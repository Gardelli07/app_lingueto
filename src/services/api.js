import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const ACCESS_TOKEN_KEY = "@lingueto:access_token";
const REFRESH_TOKEN_KEY = "@lingueto:refresh_token";
const LAST_GOOD_API_URL_KEY = "@lingueto:api_url";
const DEFAULT_TIMEOUT = 15000;

// EXPO_PUBLIC_API_URL pode conter varias URLs separadas por virgula
// (ex.: uma por rede/roteador). A primeira que responder vira a atual,
// e essa escolha e lembrada para as proximas requisicoes.
const API_URL_CANDIDATES = (process.env.EXPO_PUBLIC_API_URL || "")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

export let API_URL = API_URL_CANDIDATES[0] || "";

AsyncStorage.getItem(LAST_GOOD_API_URL_KEY)
  .then((saved) => {
    if (saved && API_URL_CANDIDATES.includes(saved)) API_URL = saved;
  })
  .catch(() => {});

// foto_url vem absoluta (link assinado do S3) em producao e relativa
// ("/uploads/...") no modo local do backend. Prefixar API_URL numa URL ja
// absoluta quebra o link, entao so prefixa quando ainda nao e absoluta.
export function resolverUrlFoto(fotoUrl) {
  if (!fotoUrl) return null;
  return /^https?:\/\//i.test(fotoUrl) ? fotoUrl : `${API_URL}${fotoUrl}`;
}

export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

// A sessao que a operacao usava terminou (logout ou login de outra conta)
// antes de ela acabar. A resposta, se chegou, e descartada.
export class SessaoEncerradaError extends ApiError {
  constructor() {
    super("Sua sessão foi encerrada. Entre novamente na sua conta.", 0, {
      detalhes: { motivo: "sessao_encerrada" },
    });
    this.name = "SessaoEncerradaError";
    this.code = "sessao_encerrada";
  }
}

// ---------------------------------------------------------------------------
// Sessao
//
// Cada login cria uma sessao nova, com os proprios tokens em memoria. Toda
// requisicao autenticada fica presa a sessao em que comecou: o token, a
// renovacao apos 401, a repeticao e o failover entre hosts usam sempre os
// tokens DESSA sessao, nunca "o que estiver no AsyncStorage agora". Se a
// sessao terminar no meio (logout, outra conta), a resposta e descartada com
// SessaoEncerradaError, uma renovacao antiga nao grava tokens por cima da
// sessao nova e uma falha antiga nao desloga a sessao nova.
//
// O AsyncStorage so guarda os tokens pra proxima abertura do app. As escritas
// passam por uma fila, na ordem em que foram pedidas, e a escrita de uma
// renovacao so acontece se a sessao dela ainda for a atual.
// ---------------------------------------------------------------------------

let sessaoAtual = null; // { geracao, accessToken, refreshToken, refreshPromise, encerrada, usuarioId }
let geracaoAtual = 0;
let filaArmazenamento = Promise.resolve();

function enfileirarArmazenamento(operacao) {
  const resultado = filaArmazenamento.then(operacao, operacao);
  filaArmazenamento = resultado.catch(() => {});
  return resultado;
}

function novaSessao(accessToken, refreshToken) {
  if (sessaoAtual) sessaoAtual.encerrada = true;
  geracaoAtual += 1;
  sessaoAtual = {
    geracao: geracaoAtual,
    accessToken: accessToken || null,
    refreshToken: refreshToken || null,
    refreshPromise: null,
    encerrada: false,
    usuarioId: null,
  };
  return sessaoAtual;
}

// Tokens salvos da abertura anterior. Toda requisicao espera isso terminar.
// Se um login acontecer antes (sessao ja criada), o que estava salvo e ignorado.
const sessaoCarregada = enfileirarArmazenamento(async () => {
  try {
    const [accessToken, refreshToken] = await Promise.all([
      AsyncStorage.getItem(ACCESS_TOKEN_KEY),
      AsyncStorage.getItem(REFRESH_TOKEN_KEY),
    ]);
    if (!sessaoAtual && geracaoAtual === 0 && (accessToken || refreshToken)) {
      novaSessao(accessToken, refreshToken);
    }
  } catch {
    // Sem tokens legiveis: segue deslogado.
  }
});

export function aguardarSessaoCarregada() {
  return sessaoCarregada;
}

// A sessao atual (objeto opaco) ou null. Quem precisa que varias chamadas
// pertencam a mesma conta (compra, restauracao, consulta de acesso) guarda
// esse objeto e passa como `sessao` nas chamadas.
export function obterSessaoAtual() {
  return sessaoAtual && !sessaoAtual.encerrada ? sessaoAtual : null;
}

export function sessaoValida(sessao) {
  return !!sessao && sessao === sessaoAtual && !sessao.encerrada;
}

// Liga a sessao ao usuario que o login devolveu (o AuthContext chama no
// signIn e ao reabrir o app).
export function vincularUsuarioSessao(usuarioId) {
  if (sessaoAtual && !sessaoAtual.encerrada && usuarioId != null) {
    sessaoAtual.usuarioId = String(usuarioId);
  }
}

// Login: comeca uma sessao nova (a anterior, se houver, termina).
export function iniciarSessao({ access_token, refresh_token } = {}) {
  const sessao = novaSessao(access_token, refresh_token);
  return enfileirarArmazenamento(async () => {
    const gravar = [];
    const apagar = [];
    (access_token ? gravar : apagar).push(ACCESS_TOKEN_KEY);
    (refresh_token ? gravar : apagar).push(REFRESH_TOKEN_KEY);
    if (gravar.length) {
      await AsyncStorage.multiSet(
        gravar.map((chave) => [
          chave,
          chave === ACCESS_TOKEN_KEY ? access_token : refresh_token,
        ]),
      );
    }
    if (apagar.length) await AsyncStorage.multiRemove(apagar);
  }).then(() => sessao);
}

// Logout: termina a sessao atual. Operacoes em andamento dela sao descartadas.
export function encerrarSessao() {
  if (sessaoAtual) sessaoAtual.encerrada = true;
  sessaoAtual = null;
  geracaoAtual += 1;
  return enfileirarArmazenamento(() =>
    AsyncStorage.multiRemove([ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY]),
  );
}

// Nomes antigos, usados pelo Login: setTokens comeca uma sessao nova.
export const setTokens = iniciarSessao;
export const clearTokens = encerrarSessao;

export async function getAccessToken() {
  await sessaoCarregada;
  return obterSessaoAtual()?.accessToken ?? null;
}

// Chamado pelo AuthContext para poder deslogar o usuario quando o
// refresh_token tambem falhar (expirado/revogado). So e chamado se a sessao
// que falhou ainda for a atual. Evita import circular entre api.js e
// AuthContext.js.
let onAuthFailure = null;
export function setOnAuthFailure(callback) {
  onAuthFailure = callback;
}

// Chamado a cada renovacao de sessao com o usuario que o backend devolve.
// Serve para o app nao ficar com foto_url vencida: as urls de midia vem
// assinadas com validade, e a copia do usuario guardada no aparelho poderia
// passar semanas sem ser atualizada. Renovacao de sessao antiga nao chama.
let onSessionRenewed = null;
export function setOnSessionRenewed(callback) {
  onSessionRenewed = callback;
}

function buildUrl(base, endpoint, params) {
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const query = Object.entries(params || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .flatMap(([key, value]) => {
      const values = Array.isArray(value) ? value : [value];

      return values.map(
        (item) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(String(item))}`,
      );
    })
    .join("&");

  return `${base}${path}${query ? `?${query}` : ""}`;
}

async function parseResponse(response) {
  if (response.status === 204) return null;

  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function attempt(base, endpoint, { method, data, params, headers, token, isFormData, timeout }) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(buildUrl(base, endpoint, params), {
      method,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(!isFormData && data !== undefined
          ? { "Content-Type": "application/json" }
          : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      ...(data !== undefined
        ? { body: isFormData ? data : JSON.stringify(data) }
        : {}),
    });

    const responseData = await parseResponse(response);

    if (!response.ok) {
      const message =
        responseData?.message ||
        responseData?.erro ||
        responseData?.error ||
        `Erro ${response.status} ao acessar a API.`;

      throw new ApiError(message, response.status, responseData);
    }

    return responseData;
  } finally {
    clearTimeout(timeoutId);
  }
}

// So pode existir um refresh em andamento por SESSAO: como o backend rotaciona
// o refresh_token a cada uso, duas chamadas concorrentes fariam a segunda
// tentar usar um refresh_token que a primeira ja revogou. A renovacao usa o
// refresh_token da propria sessao e so grava o resultado se ela ainda for a
// atual.
function renovarSessao(sessao, base) {
  if (!sessao.refreshPromise) {
    sessao.refreshPromise = (async () => {
      const refresh_token = sessao.refreshToken;
      if (!refresh_token) {
        throw new ApiError("Sessão expirada.", 401);
      }

      const response = await attempt(base, "/auth/refresh", {
        method: "POST",
        data: { refresh_token, plataforma: Platform.OS },
        headers: {},
        token: null,
        isFormData: false,
        timeout: DEFAULT_TIMEOUT,
      });

      if (!sessaoValida(sessao)) throw new SessaoEncerradaError();

      const payload = response?.dados || response?.data || response;
      if (!payload?.access_token || !payload?.refresh_token) {
        throw new ApiError("Não foi possível renovar a sessão.", 401);
      }

      sessao.accessToken = payload.access_token;
      sessao.refreshToken = payload.refresh_token;
      enfileirarArmazenamento(async () => {
        if (!sessaoValida(sessao)) return;
        await AsyncStorage.multiSet([
          [ACCESS_TOKEN_KEY, payload.access_token],
          [REFRESH_TOKEN_KEY, payload.refresh_token],
        ]);
      }).catch(() => {});
      if (payload.usuario) onSessionRenewed?.(payload.usuario);
      return payload.access_token;
    })().finally(() => {
      sessao.refreshPromise = null;
    });
  }

  return sessao.refreshPromise;
}

async function request(
  endpoint,
  {
    method = "GET",
    data,
    params,
    headers = {},
    authenticated = true,
    timeout = DEFAULT_TIMEOUT,
    // false: usa so o host atual, com o timeout cheio. Pra chamadas em que o
    // servidor demora pra responder (chat com IA): o corte de 5s dos outros
    // hosts derrubaria a resposta, e repetir em outro host gastaria cota de novo.
    failover = true,
    // Sessao a que a chamada pertence (de obterSessaoAtual). Sem ela, usa a
    // atual no momento da chamada. Se ja nao for a atual, a chamada nem sai.
    sessao: sessaoInformada,
    _isRetry = false,
  } = {},
) {
  if (API_URL_CANDIDATES.length === 0) {
    throw new ApiError(
      "Defina EXPO_PUBLIC_API_URL no arquivo .env antes de usar a API.",
    );
  }

  await sessaoCarregada;
  const geracaoInicial = geracaoAtual;
  let sessao = null;
  if (authenticated) {
    if (sessaoInformada !== undefined) {
      if (!sessaoValida(sessaoInformada)) throw new SessaoEncerradaError();
      sessao = sessaoInformada;
    } else {
      sessao = obterSessaoAtual();
    }
  }
  const token = sessao?.accessToken ?? null;
  const isFormData = typeof FormData !== "undefined" && data instanceof FormData;
  const orderedBases = failover
    ? [
        API_URL,
        ...API_URL_CANDIDATES.filter((url) => url !== API_URL),
      ].filter(Boolean)
    : [API_URL];

  let lastError = null;

  for (let i = 0; i < orderedBases.length; i += 1) {
    const base = orderedBases[i];
    const isLastCandidate = i === orderedBases.length - 1;
    // Hosts que nao sao o ultimo candidato usam um timeout curto, so
    // para descobrir rapido se estao fora do ar e trocar de rede.
    const attemptTimeout = isLastCandidate ? timeout : Math.min(timeout, 5000);

    try {
      const responseData = await attempt(base, endpoint, {
        method,
        data,
        params,
        headers,
        token,
        isFormData,
        timeout: attemptTimeout,
      });

      if (base !== API_URL) {
        API_URL = base;
        AsyncStorage.setItem(LAST_GOOD_API_URL_KEY, base).catch(() => {});
      }

      // Resposta de uma sessao que ja terminou: nao serve pra conta atual.
      if (sessao && !sessaoValida(sessao)) throw new SessaoEncerradaError();

      return responseData;
    } catch (error) {
      if (error instanceof SessaoEncerradaError) throw error;
      // Erro HTTP real (a API respondeu) — nao adianta tentar outro host.
      if (error instanceof ApiError) {
        if (sessao && !sessaoValida(sessao)) throw new SessaoEncerradaError();

        // Access token expirado/invalido: tenta renovar via refresh_token
        // DESTA sessao e refazer a requisicao original uma unica vez, ainda
        // presa a ela.
        if (
          error.status === 401 &&
          authenticated &&
          !_isRetry &&
          endpoint !== "/auth/refresh"
        ) {
          if (!sessao) {
            // Sem sessao nenhuma (tokens perdidos com usuario ainda salvo):
            // so desloga se nenhum login aconteceu enquanto isso.
            if (geracaoAtual === geracaoInicial) onAuthFailure?.();
            throw error;
          }
          try {
            await renovarSessao(sessao, base);
          } catch (erroRenovacao) {
            if (erroRenovacao instanceof SessaoEncerradaError || !sessaoValida(sessao)) {
              throw new SessaoEncerradaError();
            }
            // Falha da sessao atual: termina ela. Falha de uma sessao antiga
            // nunca desloga a nova (checado acima).
            // Sincrono de proposito: entre encerrar e avisar nao pode caber
            // um login novo (que seria deslogado por engano).
            encerrarSessao().catch(() => {});
            onAuthFailure?.();
            throw error;
          }
          return request(endpoint, {
            method,
            data,
            params,
            headers,
            authenticated,
            timeout,
            failover,
            sessao,
            _isRetry: true,
          });
        }

        throw error;
      }

      lastError = error;
      // Falha de rede/conexao — tenta o proximo host candidato.
    }
  }

  if (sessao && !sessaoValida(sessao)) throw new SessaoEncerradaError();

  if (lastError?.name === "AbortError") {
    throw new ApiError("A API demorou demais para responder.");
  }

  throw new ApiError(
    "Não foi possível conectar à API. Verifique sua internet e o endereço configurado.",
    0,
    lastError,
  );
}

const api = {
  get: (endpoint, options) => request(endpoint, { ...options, method: "GET" }),
  post: (endpoint, data, options) =>
    request(endpoint, { ...options, method: "POST", data }),
  put: (endpoint, data, options) =>
    request(endpoint, { ...options, method: "PUT", data }),
  patch: (endpoint, data, options) =>
    request(endpoint, { ...options, method: "PATCH", data }),
  delete: (endpoint, options) =>
    request(endpoint, { ...options, method: "DELETE" }),
};

export default api;

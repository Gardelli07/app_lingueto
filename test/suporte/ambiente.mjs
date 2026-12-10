// Ambiente simulado: backend (fetch), loja (expo-iap) e sessoes.
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as api from "../../src/services/api.js";
import * as iap from "../../src/services/iap.js";
import * as compras from "../../src/services/compras.js";

export const UUID = {
  1: "11111111-1111-4111-8111-111111111111",
  2: "22222222-2222-4222-8222-222222222222",
};

export function adiado() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

export const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

// Espera ate `condicao()` ser verdadeira (ou falha apos `limite` ms).
export async function aguardarAte(condicao, limite = 2000) {
  const inicio = Date.now();
  while (!condicao()) {
    if (Date.now() - inicio > limite) throw new Error("condicao nao atingida a tempo");
    await tick(2);
  }
}

// ---------------------------------------------------------------- backend --

function resumoLoja(plataforma = "ios") {
  return {
    acesso_completo: true,
    origem_acesso: "loja",
    assinatura_loja: {
      plataforma,
      status: "ativa",
      id_produto_loja: plataforma === "ios" ? "com.shironora.lingueto.anual" : "premium",
      periodo_atual_fim: "2099-01-01T00:00:00.000Z",
      renovacao_automatica: true,
    },
    acesso_concedido: null,
    assinatura: null,
  };
}

export function criarBackend() {
  const backend = {
    chamadas: [],
    identidades: { ...UUID },
    // Sobrescreviveis por teste. Recebem (req, usuario) e devolvem
    // { status, body } ou uma Promise disso.
    identidade: (req, usuario) => ({ status: 200, body: { identificador: backend.identidades[usuario] } }),
    validar: () => ({ status: 201, body: { status: "ativa", confirmacao_loja: Platform.OS === "android" ? "confirmada" : "nao_aplicavel" } }),
    minha: () => ({ status: 200, body: resumoLoja(Platform.OS) }),
    refresh: (req) => {
      const antigo = req.corpo?.refresh_token ?? "";
      const id = antigo.replace(/^rt-/, "").split("-")[0];
      return { status: 200, body: { access_token: `at-${id}-novo`, refresh_token: `rt-${id}-novo`, usuario: { id: Number(id) } } };
    },
    outras: () => ({ status: 404, body: { message: "nao encontrado" } }),
    // Tokens aceitos (access token -> usuario). Por padrao "at-<id>".
    tokenExpirado: new Set(),
  };

  globalThis.fetch = async (url, opcoes = {}) => {
    const caminho = new URL(url).pathname;
    const auth = opcoes.headers?.Authorization ?? null;
    const token = auth ? auth.replace(/^Bearer /, "") : null;
    const usuario = token ? token.replace(/^at-/, "").split("-")[0] : null;
    const req = {
      metodo: opcoes.method ?? "GET",
      caminho,
      token,
      usuario,
      corpo: opcoes.body ? JSON.parse(opcoes.body) : undefined,
    };
    backend.chamadas.push(req);

    let resposta;
    if (token && backend.tokenExpirado.has(token)) {
      resposta = { status: 401, body: { message: "Token expirado." } };
    } else if (caminho === "/auth/refresh") resposta = await backend.refresh(req);
    else if (caminho === "/assinaturas/identidade-compra") resposta = await backend.identidade(req, usuario);
    else if (caminho === "/assinaturas/validar-compra") resposta = await backend.validar(req, usuario);
    else if (caminho === "/assinaturas/minha") resposta = await backend.minha(req, usuario);
    else resposta = await backend.outras(req, usuario);

    if (resposta instanceof Error) throw resposta;
    const texto = resposta.body === undefined ? "" : JSON.stringify(resposta.body);
    return {
      ok: resposta.status >= 200 && resposta.status < 300,
      status: resposta.status,
      text: async () => texto,
    };
  };

  backend.chamadasPara = (caminho) => backend.chamadas.filter((c) => c.caminho === caminho);
  return backend;
}

export function erroHttp(status, motivo, extra = {}) {
  return {
    status,
    body: {
      message: `erro ${status}`,
      erro: `erro ${status}`,
      ...(motivo ? { detalhes: { motivo, ...extra } } : {}),
    },
  };
}

// ------------------------------------------------------------------- loja --

export function criarLoja() {
  const loja = {
    ouvintesCompra: new Set(),
    ouvintesErro: new Set(),
    pedidos: [],
    finalizadas: [],
    disponiveis: [],
    restauracoes: 0,
    // (args) => lista | Promise<lista> | lanca
    responderPedido: () => [],
    async initConnection() {
      return true;
    },
    async fetchProducts() {
      return [];
    },
    purchaseUpdatedListener(fn) {
      loja.ouvintesCompra.add(fn);
      return { remove: () => loja.ouvintesCompra.delete(fn) };
    },
    purchaseErrorListener(fn) {
      loja.ouvintesErro.add(fn);
      return { remove: () => loja.ouvintesErro.delete(fn) };
    },
    async requestPurchase(args) {
      loja.pedidos.push(args);
      return loja.responderPedido(args);
    },
    async finishTransaction({ purchase }) {
      loja.finalizadas.push(purchase);
    },
    async getAvailablePurchases() {
      return loja.disponiveis;
    },
    async restorePurchases() {
      loja.restauracoes += 1;
    },
    emitir(compra) {
      for (const fn of [...loja.ouvintesCompra]) fn(compra);
    },
    emitirErro(erro) {
      for (const fn of [...loja.ouvintesErro]) fn(erro);
    },
  };
  return loja;
}

export function compraIOS({ transactionId = "2000000001", produto = "com.shironora.lingueto.anual", conta = UUID[1], data = Date.now() } = {}) {
  return {
    id: transactionId,
    transactionId,
    productId: produto,
    purchaseToken: "jws.muito.longo",
    purchaseState: "purchased",
    transactionDate: data,
    appAccountToken: conta,
  };
}

export function compraAndroid({ token = "TokenAbC-1", conta = UUID[1], estado = "purchased", confirmada = false, data = Date.now() } = {}) {
  return {
    id: token,
    productId: "premium",
    purchaseToken: token,
    purchaseState: estado,
    isAcknowledgedAndroid: confirmada,
    transactionDate: data,
    obfuscatedAccountIdAndroid: conta,
  };
}

export const PLANO_IOS = { sku: "com.shironora.lingueto.anual" };
export const PLANO_ANDROID = { sku: "premium", offerToken: "oferta-anual", basePlanId: "anual" };

// --------------------------------------------------------------- sessoes --

export async function preparar({ plataforma = "ios" } = {}) {
  Platform.OS = plataforma;
  compras.__reiniciarComprasParaTestes();
  await api.encerrarSessao();
  AsyncStorage.__definirAtraso(0);
  const backend = criarBackend();
  const loja = criarLoja();
  iap.__definirModuloLojaParaTestes(loja);
  return { backend, loja };
}

// Login simulado da conta `id`: sessao nova + contexto de compras ativo.
export async function logar(id, { ativar = true, temAcesso = () => false } = {}) {
  const sessao = await api.iniciarSessao({ access_token: `at-${id}`, refresh_token: `rt-${id}` });
  api.vincularUsuarioSessao(id);
  const acessos = [];
  const segundoPlano = [];
  const ctx = compras.criarContextoCompras({
    usuarioId: id,
    aoAcesso: (_c, resumo) => acessos.push(resumo),
    aoResultadoEmSegundoPlano: (r, origem) => segundoPlano.push({ r, origem }),
  });
  if (ativar) compras.ativarContextoCompras(ctx, { temAcesso });
  await tick(5);
  return { sessao, ctx, acessos, segundoPlano };
}

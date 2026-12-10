import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Alert, AppState } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  aguardarSessaoCarregada,
  encerrarSessao,
  obterSessaoAtual,
  sessaoValida,
  setOnAuthFailure,
  setOnSessionRenewed,
  vincularUsuarioSessao,
} from "../services/api";
import {
  MODO_SANDBOX_COMPRAS,
  assinarSandbox as assinarSandboxNoBackend,
  buscarMinhaAssinatura,
} from "../services/assinaturas";
import {
  ativarContextoCompras,
  comprar,
  criarContextoCompras,
  encerrarContextoCompras,
  restaurar,
} from "../services/compras";
import {
  aplicarAcessoAoUsuario,
  criarAtualizadorAcesso,
  criarControleConsultas,
  marcarAcessoNaoVerificado,
  normalizarAcesso,
  sanitizarUsuarioSalvo,
  usuarioTemPremium,
} from "../services/acessoPremium";
import { CompraError } from "../services/errosCompra";
import { abrirGerenciarAssinaturas } from "../services/iap";
import { copiarTexto } from "../util/clipboard";
import { setActiveUser } from "../util/userScope";
import { useThemeMode } from "../theme";

const AuthContext = createContext(null);
const USER_STORAGE_KEY = "@lingueto:user";
// Protocolos de revisao ja avisados em segundo plano, por conta (evita o
// mesmo alerta a cada abertura do app enquanto a transacao continua na loja).
const AVISOS_STORAGE_PREFIX = "@lingueto:avisos_compra:";
const MAX_AVISOS_GUARDADOS = 20;

// Escritas do usuario no AsyncStorage em fila, na ordem em que aconteceram:
// uma gravacao atrasada nao ressuscita o usuario depois do logout.
let filaUsuario = Promise.resolve();
function gravarUsuario(usuario) {
  const operacao = () =>
    usuario
      ? AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(usuario))
      : AsyncStorage.removeItem(USER_STORAGE_KEY);
  filaUsuario = filaUsuario.then(operacao, operacao).catch(() => {});
  return filaUsuario;
}

async function avisoJaMostrado(usuarioId, protocolo) {
  try {
    const raw = await AsyncStorage.getItem(AVISOS_STORAGE_PREFIX + usuarioId);
    const lista = raw ? JSON.parse(raw) : [];
    if (Array.isArray(lista) && lista.includes(protocolo)) return true;
    const nova = [...(Array.isArray(lista) ? lista : []), protocolo].slice(-MAX_AVISOS_GUARDADOS);
    await AsyncStorage.setItem(AVISOS_STORAGE_PREFIX + usuarioId, JSON.stringify(nova));
    return false;
  } catch {
    return false;
  }
}

export function AuthProvider({ children }) {
  const { aplicarTemaDoAparelho } = useThemeMode();
  const [user, setUser] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const contextoComprasRef = useRef(null);
  const userRef = useRef(null);
  userRef.current = user;

  useEffect(() => {
    Promise.all([AsyncStorage.getItem(USER_STORAGE_KEY), aguardarSessaoCarregada()])
      .then(([raw]) => {
        const salvo = raw ? sanitizarUsuarioSalvo(JSON.parse(raw)) : null;
        if (salvo) {
          setUser(salvo);
          vincularUsuarioSessao(salvo.id);
        }
        setActiveUser(salvo);
      })
      .catch(() => {
        setActiveUser(null);
      })
      .finally(() => setCarregando(false));
  }, []);

  // Login: o Login.js ja comecou a sessao nova (setTokens). O plano da conta
  // anterior nunca e reaproveitado: so o que vier do backend para ESTA conta.
  function signIn(userData) {
    const { acesso, loja_assinatura, plano, ...dados } = userData || {};
    const next = { ...dados, plano: "gratuito" };
    vincularUsuarioSessao(next.id);
    setUser(next);
    setActiveUser(next);
    gravarUsuario(next);
    // O login e o unico momento em que o app olha o tema do aparelho e ja
    // deixa o app claro ou escuro de acordo. Depois disso, so o switch de
    // "Modo escuro" no Perfil muda (ver src/theme/ThemeContext.js).
    aplicarTemaDoAparelho();
  }

  function updateUser(dadosParciais) {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...dadosParciais };
      setActiveUser(next);
      gravarUsuario(next);
      return next;
    });
  }

  // Logout: encerra a sessao (operacoes em andamento dela sao descartadas),
  // o contexto de compras e o estado salvo.
  const signOut = useCallback(() => {
    encerrarContextoCompras(contextoComprasRef.current);
    contextoComprasRef.current = null;
    encerrarSessao().catch(() => {});
    setUser(null);
    setActiveUser(null);
    gravarUsuario(null);
  }, []);

  // Registra o signOut para que api.js possa deslogar o usuario quando o
  // refresh_token da sessao ATUAL falhar (expirado/revogado).
  useEffect(() => {
    setOnAuthFailure(signOut);
    // A cada renovacao de sessao o backend devolve o usuario de novo, com a
    // foto_url reassinada. Sem isso a copia guardada no aparelho envelheceria
    // ate a assinatura da url vencer e o avatar parar de carregar. O plano e
    // o acesso nao vem daqui.
    setOnSessionRenewed((usuario) => {
      setUser((prev) => {
        if (!prev || String(prev.id) !== String(usuario?.id)) return prev;
        const { acesso, plano, loja_assinatura, ...dados } = usuario;
        const next = { ...prev, ...dados };
        setActiveUser(next);
        gravarUsuario(next);
        return next;
      });
    });
  }, [signOut]);

  const idUsuario = user?.id ?? null;

  // Estado confirmado do /assinaturas/minha. Resposta de outra conta ou de
  // sessao encerrada e descartada (aplicarAcessoAoUsuario confere o dono).
  // Respostas concorrentes do /minha: so vale a consulta iniciada por ultimo
  // que ja respondeu (ordem tirada antes do GET; ver criarControleConsultas).
  const controleRef = useRef(null);
  if (!controleRef.current) controleRef.current = criarControleConsultas();

  const aplicarResumo = useCallback((idDono, resumo, ordem = null) => {
    if (ordem !== null && !controleRef.current.aceitarSucesso(idDono, ordem)) return;
    const acesso = normalizarAcesso(resumo, idDono);
    setUser((prev) => {
      const next = aplicarAcessoAoUsuario(prev, idDono, acesso);
      if (next !== prev) {
        setActiveUser(next);
        gravarUsuario(next);
      }
      return next;
    });
  }, []);

  const atualizadorRef = useRef(null);
  if (!atualizadorRef.current) {
    atualizadorRef.current = criarAtualizadorAcesso({
      buscar: (sessao) => buscarMinhaAssinatura({ sessao }),
      sessaoValida,
      controle: controleRef.current,
      aplicar: (sessao, resumo, ordem) => aplicarResumo(sessao.usuarioId, resumo, ordem),
      falhar: (sessao, _erro, ordem) => {
        if (ordem != null && !controleRef.current.aceitarFalha(sessao.usuarioId, ordem)) return;
        setUser((prev) => {
          const next = marcarAcessoNaoVerificado(prev, sessao.usuarioId);
          if (next !== prev) gravarUsuario(next);
          return next;
        });
      },
    });
  }

  const atualizarAcesso = useCallback((opcoes) => {
    const sessao = obterSessaoAtual();
    if (!sessao?.usuarioId) return Promise.resolve(false);
    return atualizadorRef.current.atualizar(sessao, opcoes);
  }, []);

  // Ao entrar (ou reabrir o app) e ao voltar para o primeiro plano.
  const forcarNaVoltaRef = useRef(false);
  useEffect(() => {
    if (!idUsuario) return undefined;
    atualizarAcesso({ forcar: true });
    const assinatura = AppState.addEventListener("change", (estado) => {
      if (estado !== "active") return;
      const forcar = forcarNaVoltaRef.current;
      forcarNaVoltaRef.current = false;
      atualizarAcesso({ forcar });
    });
    return () => assinatura.remove();
  }, [idUsuario, atualizarAcesso]);

  // Resultados que chegam sem ninguem esperando (renovacao, compra
  // reentregue, reconciliacao). So a titularidade em revisao vira aviso, uma
  // vez por protocolo e conta; o resto e silencioso (a pessoa nao iniciou
  // nada agora, e uma compra de outra conta nao e da conta dela).
  const aoResultadoEmSegundoPlano = useCallback((resultado) => {
    const erro = resultado?.erro;
    const dono = userRef.current?.id;
    if (!erro || erro.code !== "titularidade_em_revisao" || !erro.protocolo || dono == null) return;
    avisoJaMostrado(String(dono), erro.protocolo).then((jaMostrado) => {
      if (jaMostrado || String(userRef.current?.id) !== String(dono)) return;
      Alert.alert("Compra em análise", erro.message, [
        { text: "Copiar protocolo", onPress: () => copiarTexto(erro.protocolo) },
        { text: "OK" },
      ]);
    });
  }, []);

  // Contexto de compras desta conta e desta sessao: observadores da loja,
  // reconciliacao e deduplicacao. Encerrado no logout/troca de conta.
  useEffect(() => {
    if (!idUsuario) return undefined;
    const sessao = obterSessaoAtual();
    if (!sessao || String(sessao.usuarioId) !== String(idUsuario)) return undefined;
    const ctx = criarContextoCompras({
      usuarioId: idUsuario,
      aoAcesso: (contexto, resumo, marca) => {
        if (sessaoValida(contexto.sessao)) aplicarResumo(contexto.usuarioId, resumo, marca ?? null);
      },
      marcarConsultaAcesso: () => controleRef.current.iniciar(),
      aoResultadoEmSegundoPlano,
      // Etapa 3.3: estado atual para conferir pagamento pendente antes da
      // compra. Consulta o /minha agora (aplicando o resultado na tela); sem
      // conexao, usa o ultimo estado confirmado desta conta.
      acessoAntesDaCompra: async () => {
        const ordem = controleRef.current.iniciar();
        try {
          const resumo = await buscarMinhaAssinatura({ sessao });
          if (sessaoValida(sessao)) aplicarResumo(idUsuario, resumo, ordem);
          return normalizarAcesso(resumo, idUsuario);
        } catch {
          const atual = userRef.current;
          return atual && String(atual.id) === String(idUsuario) && atual.acesso &&
            String(atual.acesso.usuarioId) === String(idUsuario)
            ? atual.acesso
            : null;
        }
      },
    });
    contextoComprasRef.current = ctx;
    ativarContextoCompras(ctx, { temAcesso: () => usuarioTemPremium(userRef.current) });
    return () => {
      encerrarContextoCompras(ctx);
      if (contextoComprasRef.current === ctx) contextoComprasRef.current = null;
    };
  }, [idUsuario, aplicarResumo, aoResultadoEmSegundoPlano]);

  function contextoAtual() {
    const ctx = contextoComprasRef.current;
    if (!ctx) {
      throw new CompraError(
        "Entre na sua conta para assinar.",
        "sessao_encerrada",
      );
    }
    return ctx;
  }

  // Compra pelo paywall (ver compras.comprar).
  async function comprarPremium(plano) {
    return comprar(contextoAtual(), plano);
  }

  // "Restaurar compras" (exigido pela Apple). Ver compras.restaurar.
  async function restaurarCompras() {
    return restaurar(contextoAtual());
  }

  // Assinatura de teste do modo sandbox (MODO_SANDBOX_COMPRAS, so com backend
  // local em modo sandbox): devolve o resumo do /minha, como a loja.
  async function assinarSandbox() {
    if (!MODO_SANDBOX_COMPRAS) throw new CompraError("Modo sandbox desligado.", "indisponivel");
    const sessao = obterSessaoAtual();
    const ordem = controleRef.current.iniciar();
    const resumo = await assinarSandboxNoBackend({ sessao });
    if (sessao?.usuarioId && sessaoValida(sessao)) aplicarResumo(sessao.usuarioId, resumo, ordem);
    return { acessoCompleto: resumo?.acesso_completo === true };
  }

  // Abre o gerenciamento da loja e forca a releitura do acesso na volta.
  async function gerenciarAssinatura(plataforma) {
    forcarNaVoltaRef.current = true;
    await abrirGerenciarAssinaturas(plataforma);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        carregando,
        signIn,
        updateUser,
        signOut,
        comprarPremium,
        restaurarCompras,
        assinarSandbox,
        atualizarAcesso,
        gerenciarAssinatura,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

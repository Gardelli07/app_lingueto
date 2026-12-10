import { ApiError, SessaoEncerradaError } from "./api";

// Erro de compra/restauracao ja traduzido pra tela. `code`:
//   cancelada | pendente | ocupado | indisponivel | loja | conexao |
//   sessao_encerrada | backend_indisponivel | identidade_indisponivel |
//   outra_conta | teste_nao_autorizado | titularidade_em_revisao |
//   atualizar_app | recusada | pendencia_loja (Etapa 3.3: pagamento pendente
//   na loja impede compra nova)
// `protocolo` so existe quando o backend mandou um (titularidade em revisao).
export class CompraError extends Error {
  constructor(message, code, { causa = null, motivo = null, protocolo = null, status = null } = {}) {
    super(message);
    this.name = "CompraError";
    this.code = code;
    this.causa = causa;
    this.motivo = motivo;
    this.protocolo = protocolo;
    this.status = status;
  }
}

// Recusas do backend que NAO mudam se a mesma compra for enviada de novo.
export const CODIGOS_DEFINITIVOS = new Set([
  "outra_conta",
  "teste_nao_autorizado",
  "titularidade_em_revisao",
  "atualizar_app",
  "recusada",
]);

function motivoDe(error) {
  const motivo = error?.data?.detalhes?.motivo;
  return typeof motivo === "string" ? motivo : null;
}

function protocoloDe(error) {
  const protocolo = error?.data?.detalhes?.protocolo;
  if (typeof protocolo === "number" && Number.isFinite(protocolo)) return String(protocolo);
  return typeof protocolo === "string" && /^\d{1,20}$/.test(protocolo) ? protocolo : null;
}

const MENSAGEM_CONEXAO =
  "Não foi possível falar com o Lingueto. Confira sua conexão com a internet e tente de novo.";

// Traduz um erro da API conforme a etapa em que aconteceu:
//   "identidade" (GET /assinaturas/identidade-compra), "validacao"
//   (POST /assinaturas/validar-compra) ou "acesso" (GET /assinaturas/minha).
export function erroDaApi(error, etapa) {
  if (error instanceof CompraError) return error;
  if (error instanceof SessaoEncerradaError || error?.code === "sessao_encerrada") {
    return new CompraError(
      "Sua sessão foi encerrada. Entre novamente na sua conta para continuar.",
      "sessao_encerrada",
      { causa: error },
    );
  }
  if (!(error instanceof ApiError)) {
    return new CompraError(MENSAGEM_CONEXAO, "conexao", { causa: error });
  }

  const status = error.status;
  const motivo = motivoDe(error);
  const extra = { causa: error, motivo, status };

  if (status === 0) return new CompraError(MENSAGEM_CONEXAO, "conexao", extra);
  if (status === 401) {
    return new CompraError(
      "Sua sessão foi encerrada. Entre novamente na sua conta para continuar.",
      "sessao_encerrada",
      extra,
    );
  }

  if (etapa === "identidade") {
    // 404 = backend sem a rota (versao anterior). Qualquer outra falha
    // tambem impede a compra: sem identificador nao se abre a loja.
    return new CompraError(
      status === 404
        ? "As assinaturas estão temporariamente indisponíveis. Tente novamente mais tarde ou atualize o aplicativo."
        : "Não foi possível preparar a sua compra agora. Tente novamente em alguns minutos.",
      "identidade_indisponivel",
      extra,
    );
  }

  if (status === 403 && motivo === "identidade_divergente") {
    return new CompraError(
      "Esta assinatura foi feita em outra conta do Lingueto. Entre na conta usada na compra para ter acesso.",
      "outra_conta",
      extra,
    );
  }
  if (status === 403 && motivo === "compra_teste_nao_autorizada") {
    return new CompraError(
      "Esta é uma compra de teste, e esta conta não está autorizada a usar compras de teste.",
      "teste_nao_autorizado",
      extra,
    );
  }
  if (status === 409 && motivo === "titularidade_em_revisao") {
    const protocolo = protocoloDe(error);
    return new CompraError(
      protocolo
        ? `Não foi possível confirmar que esta compra é desta conta. Fale com o suporte do Lingueto informando o protocolo ${protocolo}.`
        : "Não foi possível confirmar que esta compra é desta conta. Fale com o suporte do Lingueto.",
      "titularidade_em_revisao",
      { ...extra, protocolo },
    );
  }
  if (status === 409 && motivo === "identidade_obrigatoria") {
    return new CompraError(
      "Atualize o aplicativo para concluir a compra.",
      "atualizar_app",
      extra,
    );
  }
  if (status === 403 || status === 409 || status === 400 || status === 404 || status === 422) {
    // Recusa sem motivo conhecido: usa a mensagem do backend, que e escrita
    // pra pessoa, sem prometer nada alem dela.
    return new CompraError(
      error.message || "Não foi possível validar esta compra.",
      "recusada",
      extra,
    );
  }

  // 5xx (inclusive 501 "nao configurado" e 503 "loja indisponivel"), 429 e
  // demais: temporario.
  if (etapa === "acesso") {
    return new CompraError(
      "Não foi possível atualizar o seu acesso agora. Tente novamente em alguns instantes.",
      "backend_indisponivel",
      extra,
    );
  }
  return new CompraError(
    "O Lingueto não conseguiu validar a compra agora. Se a cobrança foi concluída na loja, a compra continua registrada nela e é verificada de novo na próxima vez que você abrir o app nesta conta.",
    "backend_indisponivel",
    extra,
  );
}

// Erro vindo da loja (expo-iap): cancelamento, pagamento pendente, falha.
export function erroDaLoja(error, nomeDaLoja = "na loja") {
  if (error instanceof CompraError) return error;
  const code = error?.code;
  if (code === "user-cancelled" || code === "E_USER_CANCELLED") {
    return new CompraError("Compra cancelada.", "cancelada", { causa: error });
  }
  if (code === "deferred-payment" || code === "pending") {
    return erroPendente(error);
  }
  if (code === "network-error" || code === "service-disconnected") {
    return new CompraError(
      `Não foi possível falar ${nomeDaLoja}. Confira sua conexão e tente de novo.`,
      "loja",
      { causa: error },
    );
  }
  return new CompraError(
    `Não foi possível concluir a operação ${nomeDaLoja}. Tente novamente.`,
    "loja",
    { causa: error },
  );
}

export function erroPendente(causa = null) {
  return new CompraError(
    "Sua compra está aguardando a aprovação do pagamento pela loja. Quando ela for aprovada, abra o Lingueto nesta mesma conta para liberar o acesso.",
    "pendente",
    { causa },
  );
}

// Titulo do alerta para cada codigo.
export function tituloDoErro(error) {
  switch (error?.code) {
    case "pendente":
    case "pendencia_loja":
      return "Pagamento pendente";
    case "conexao":
      return "Sem conexão";
    case "sessao_encerrada":
      return "Sessão encerrada";
    case "backend_indisponivel":
      return "Serviço indisponível";
    case "identidade_indisponivel":
      return "Assinatura indisponível";
    case "outra_conta":
      return "Assinatura de outra conta";
    case "teste_nao_autorizado":
      return "Compra de teste";
    case "titularidade_em_revisao":
      return "Compra em análise";
    case "atualizar_app":
      return "Atualize o aplicativo";
    case "ocupado":
      return "Aguarde";
    default:
      return "Não foi possível concluir";
  }
}

import { Platform } from "react-native";
import api from "./api";
import { CompraError, erroDaApi } from "./errosCompra";

// Cliente das rotas de assinatura do backend (Etapa 2.2). Toda chamada aceita
// `sessao` (de obterSessaoAtual): com ela, a chamada so sai, e a resposta so
// e aceita, se a sessao ainda for a mesma (ver api.js).

// Acesso do usuario logado, calculado pelo backend com a mesma regra que
// protege GET /conteudos/:id. Resposta:
//   { acesso_completo, origem_acesso, assinatura_loja, acesso_concedido,
//     assinatura }
// Quem decide o acesso e `acesso_completo`; o resto so serve pra exibir
// (ver acessoPremium.js).
export function buscarMinhaAssinatura({ sessao } = {}) {
  return api.get("/assinaturas/minha", sessao ? { sessao } : undefined);
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function uuidValido(valor) {
  return typeof valor === "string" && UUID.test(valor);
}

// Identificador opaco da conta para a compra: appAccountToken (iOS) e
// obfuscatedAccountId (Android). Gerado pelo backend (UUID aleatorio, estavel
// por conta); nunca derivado de e-mail, nome ou id. Devolve em minusculas.
// Qualquer falha (404 de backend antigo, rede, UUID invalido) lanca
// CompraError "identidade_indisponivel"/"conexao"/"sessao_encerrada": sem
// identificador nao se abre a loja.
export async function buscarIdentidadeCompra({ sessao } = {}) {
  let resposta;
  try {
    resposta = await api.get("/assinaturas/identidade-compra", sessao ? { sessao } : undefined);
  } catch (error) {
    throw erroDaApi(error, "identidade");
  }
  const identificador = resposta?.identificador;
  if (!uuidValido(identificador)) {
    throw new CompraError(
      "Não foi possível preparar a sua compra agora. Tente novamente mais tarde ou atualize o aplicativo.",
      "identidade_indisponivel",
    );
  }
  return identificador.toLowerCase();
}

// Corpo do POST /assinaturas/validar-compra.
// - Android: quem identifica a compra e o purchaseToken completo.
// - iOS: o backend valida pela App Store Server API usando id_transacao. O
//   token_compra e obrigatorio no contrato (8..10000), mas o backend nao usa
//   o valor no iOS; vai o proprio transactionId em vez do JWS (milhares de
//   caracteres de dado sensivel sem necessidade).
export function corpoValidacao(compra) {
  if (Platform.OS === "android") {
    return {
      plataforma: "android",
      token_compra: compra.purchaseToken,
      id_produto: compra.productId,
    };
  }
  const idTransacao = String(compra.transactionId || compra.id || "");
  return {
    plataforma: "ios",
    id_transacao: idTransacao,
    token_compra: idTransacao,
    id_produto: compra.productId,
  };
}

// Registra a compra no backend. Resposta 201: o registro da assinatura +
// `confirmacao_loja` ("confirmada" | "pendente" | "falhou" | "nao_aplicavel").
// O 201 NAO significa acesso: o acesso vem do /assinaturas/minha.
export function validarCompra(compra, { sessao } = {}) {
  return api.post("/assinaturas/validar-compra", corpoValidacao(compra), sessao ? { sessao } : undefined);
}

// Teste local: com EXPO_PUBLIC_MODO_SANDBOX_COMPRAS=true o paywall nao abre a
// loja e manda uma compra falsa direto pro validar-compra. So funciona contra
// um backend com MODO_SANDBOX_COMPRAS=true, que ignora o token e grava uma
// assinatura "sandbox_..."; o backend de producao recusa esse token.
export const MODO_SANDBOX_COMPRAS =
  process.env.EXPO_PUBLIC_MODO_SANDBOX_COMPRAS === "true";

// Sem productId: o backend usa o produto "sandbox_base_<plataforma>".
// Devolve o resumo do /minha (o acesso continua vindo dele).
export async function assinarSandbox({ sessao } = {}) {
  const token = `sandbox_app_${Date.now()}`;
  await validarCompra({ purchaseToken: token, transactionId: token }, { sessao });
  return buscarMinhaAssinatura({ sessao });
}

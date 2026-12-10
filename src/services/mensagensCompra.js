// Textos do resultado de uma compra/restauracao (Etapa 3.2). Funcoes puras:
// a tela so mostra. Regras:
// - Acesso completo NAO prova que a assinatura nova esta ativa: a conta pode
//   ter acesso manual, corporativo, pela empresa ou por outra loja.
// - Android sem confirmacao utilizavel do backend (incompativel) e dito com
//   clareza: sem confirmacao, o Google Play pode cancelar e reembolsar.
// - Pagamento pendente nunca aparece como compra concluida.
// - Nada e prometido alem do que o backend confirmou.

import { LOJAS } from "./iap";

const ORIGEM_TEXTO = {
  concedido: "um acesso liberado pela equipe do Lingueto ou por contrato",
  empresa_ou_permissao: "um acesso da sua empresa ou uma permissão da equipe do Lingueto",
  loja: "uma assinatura feita em outra loja",
};

// Situacao, no resumo do /minha, da assinatura de loja da plataforma da compra.
//   "ativa"     : uma assinatura desta loja da acesso agora;
//   "pendente"  : ha assinatura desta loja com pagamento pendente;
//   "inativa"   : o backend informou e nenhuma desta loja da acesso;
//   "desconhecida": backend antigo, sem como saber.
export function situacaoDaLoja(resumo, plataforma) {
  if (!resumo || typeof resumo !== "object") return "desconhecida";
  if (Array.isArray(resumo.assinaturas_loja)) {
    const daLoja = resumo.assinaturas_loja.filter((a) => a?.plataforma === plataforma);
    if (daLoja.some((a) => a.concede_acesso === true)) return "ativa";
    if (daLoja.some((a) => a.status === "pagamento_pendente")) return "pendente";
    return "inativa";
  }
  if (typeof resumo.origem_acesso === "string") {
    return resumo.origem_acesso === "loja" && resumo.assinatura_loja?.plataforma === plataforma
      ? "ativa"
      : "inativa";
  }
  return "desconhecida";
}

// Resultado de comprar() -> { titulo, mensagem, fechar }.
export function mensagemCompraRegistrada(resultado, plataforma) {
  const loja = LOJAS[plataforma] ?? LOJAS.android;
  if (resultado?.tipo === "aguardando_loja") {
    return {
      titulo: "Compra em processamento",
      mensagem: `${loja.nome} ainda não confirmou a compra. Se ela for aprovada, o Lingueto a valida automaticamente enquanto você estiver nesta conta. Você também pode tocar em "Restaurar compras" mais tarde.`,
      fechar: false,
    };
  }

  const android = plataforma === "android";
  if (android && resultado.confirmacao === "pendente") {
    return {
      titulo: "Pagamento pendente",
      mensagem: `${loja.nome} ainda não concluiu o pagamento. O Premium só é liberado depois que o pagamento for aprovado. Acompanhe em ${loja.caminhoAssinaturas}.`,
      fechar: false,
    };
  }
  if (android && (resultado.finalizacao === "incompativel" || !resultado.confirmacao || resultado.confirmacao === "nao_aplicavel")) {
    return {
      titulo: "Compra sem confirmação",
      mensagem: `A compra foi enviada ao Lingueto, mas não recebemos a confirmação dela com o ${loja.nome}. Sem essa confirmação, o ${loja.nome} pode cancelar e reembolsar a compra automaticamente. Toque em "Restaurar compras" em alguns instantes; se continuar assim, fale com o suporte.`,
      fechar: false,
    };
  }

  const avisoConfirmacao =
    android && resultado.confirmacao === "falhou"
      ? `\n\nA confirmação com o ${loja.nome} não foi concluída agora e será tentada de novo pelo Lingueto.`
      : "";

  if (!resultado.acessoConfirmado) {
    return {
      titulo: "Compra registrada",
      mensagem: `Sua compra foi registrada, mas não foi possível atualizar o seu acesso agora. Ele será atualizado quando o app conseguir falar com o Lingueto; você também pode tocar em "Restaurar compras" em alguns instantes.${avisoConfirmacao}`,
      fechar: false,
    };
  }

  const resumo = resultado.resumo;
  const situacao = situacaoDaLoja(resumo, plataforma);

  if (situacao === "pendente") {
    return {
      titulo: "Pagamento pendente",
      mensagem: `A compra foi registrada, mas ${loja.nome} informa pagamento pendente. A assinatura só é ativada depois que o pagamento for aprovado. Acompanhe em ${loja.caminhoAssinaturas}.${avisoConfirmacao}`,
      fechar: resultado.acessoCompleto === true,
    };
  }

  if (resultado.acessoCompleto && situacao === "ativa") {
    return {
      titulo: "Assinatura ativa",
      mensagem: `Tudo pronto! O Premium já está liberado na sua conta.\n\nPara mais detalhes, acesse ${loja.caminhoAssinaturas}.${avisoConfirmacao}`,
      fechar: true,
    };
  }

  if (resultado.acessoCompleto && situacao === "inativa") {
    const origem = ORIGEM_TEXTO[resumo?.origem_acesso] ?? "outra origem";
    return {
      titulo: "Compra registrada",
      mensagem: `Sua conta já tem acesso Premium por ${origem}. A compra foi registrada, mas ${loja.nome} ainda não a informou como ativa. Confira em ${loja.caminhoAssinaturas}; se não quiser manter as duas, cancele a assinatura na loja.${avisoConfirmacao}`,
      fechar: true,
    };
  }

  if (resultado.acessoCompleto) {
    // Backend antigo: o acesso esta confirmado, a origem nao.
    return {
      titulo: "Premium liberado",
      mensagem: `O Premium está liberado na sua conta. Para conferir a assinatura, acesse ${loja.caminhoAssinaturas}.${avisoConfirmacao}`,
      fechar: true,
    };
  }

  return {
    titulo: "Compra registrada",
    mensagem: `A compra foi registrada, mas a loja não a informou como ativa, então o Premium não foi liberado. Confira a assinatura em ${loja.caminhoAssinaturas}.${avisoConfirmacao}`,
    fechar: false,
  };
}

// Restauracao com acesso completo -> texto que nao afirma que a assinatura
// da loja esta ativa quando o acesso vem de outra origem.
export function mensagemRestauracaoComAcesso(r, plataforma) {
  const loja = LOJAS[plataforma] ?? LOJAS.android;
  const situacao = situacaoDaLoja(r?.resumo, plataforma);
  if (situacao === "inativa") {
    const origem = ORIGEM_TEXTO[r?.resumo?.origem_acesso] ?? "outra origem";
    return {
      titulo: "Premium liberado",
      mensagem: `O Premium está liberado na sua conta por ${origem}. As compras encontradas ${loja.na} foram enviadas, mas nenhuma assinatura desta loja está ativa nesta conta.`,
    };
  }
  if (situacao === "pendente") {
    return {
      titulo: "Premium liberado",
      mensagem: `O Premium está liberado na sua conta, mas há uma assinatura ${loja.na} com pagamento pendente. Para regularizar, acesse ${loja.caminhoAssinaturas}.`,
    };
  }
  return { titulo: "Compras restauradas", mensagem: "O Premium já está liberado na sua conta." };
}

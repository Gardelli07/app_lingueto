// Estado do Premium no app, a partir do GET /assinaturas/minha.
//
// Regras:
// - Quem decide o acesso e `acesso_completo` do backend. Nada aqui concede
//   Premium a partir do status de uma assinatura ou do 201 de uma compra.
// - `origem_acesso`, `assinatura_loja` e `acesso_concedido` decidem so o
//   TEXTO e qual loja o "Gerenciar" abre. O campo legado `assinatura` (o
//   registro mais recente, de qualquer status) so aparece em mensagens de
//   historico (expirou, pagamento pendente), nunca no acesso nem no gerenciar.
// - `assinaturas_loja` (Etapa 3.2; ausente em backend anterior) lista as
//   assinaturas de loja da conta, inclusive as que NAO dao acesso (pagamento
//   pendente, teste, dado incompleto). Um acesso manual/corporativo nao
//   esconde uma cobranca da loja.
// - O ultimo estado confirmado fica salvo junto com o usuario e carrega o id
//   da conta: estado de outra conta e descartado.
// - Uma falha de rede nao revoga um acesso ja confirmado; marca o estado
//   como "nao verificado" — mas so dentro do limite offline (ver abaixo).
// - `usuario.plano` e so um reflexo do estado confirmado (compatibilidade);
//   nunca e lido para decidir acesso.

import { LOJAS } from "./iap";

export const PLANO_GRATUITO = "gratuito";
export const PLANO_PREMIUM = "base";

// Limite offline (Etapa 3.2). Sem nova confirmacao do backend, o ultimo
// acesso confirmado vale ate o MENOR entre:
//   - o fim conhecido da fonte do acesso (quando houver);
//   - confirmadoEm + LIMITE_SEM_CONFIRMACAO_MS.
// Antes nao havia limite quando a fonte nao tinha data de fim (empresa,
// permissao direta, acesso manual sem fim, backend antigo): um contrato
// encerrado ou uma permissao revogada continuavam liberando o app para
// sempre sem internet. O backend continua conferindo o acesso nas rotas.
// Etapa 3.3: 72h APROVADO como decisao comercial (contadas da ultima
// confirmacao valida do backend; o fim da assinatura e limite adicional e
// vale o menor). Nao alterar sem nova decisao comercial.
export const LIMITE_SEM_CONFIRMACAO_MS = 72 * 60 * 60 * 1000;
// Relogio do aparelho voltou para antes da confirmacao (alem desta folga):
// o estado salvo nao e confiavel e precisa ser confirmado de novo.
export const TOLERANCIA_RELOGIO_MS = 10 * 60 * 1000;

const ORIGENS = new Set(["loja", "concedido", "empresa_ou_permissao", "nenhum"]);
const PLATAFORMAS_LOJA = new Set(["ios", "android"]);
const AMBIENTES = new Set(["producao", "sandbox", "teste_licenca", "desconhecido"]);
const TIPOS_COMPRA = new Set(["comercial", "teste", "desconhecido"]);
const ACOES_LOJA = new Set(["regularizar_pagamento", "verificar_assinatura"]);
const CONFIRMACOES_LOJA = new Set(["nao_aplicavel", "pendente", "confirmada", "falhou"]);
const MAX_ASSINATURAS_LOJA = 10;

function registro(dado) {
  if (!dado || typeof dado !== "object") return null;
  return {
    plataforma: dado.plataforma ?? null,
    status: dado.status ?? null,
    idProduto: dado.id_produto_loja ?? null,
    fim: dado.periodo_atual_fim ?? null,
    renovacaoAutomatica: dado.renovacao_automatica === true,
  };
}

// Item de `assinaturas_loja`. Valor fora do contrato vira "desconhecido";
// nunca e promovido a comercial ou a produção.
function itemLoja(dado) {
  if (!dado || typeof dado !== "object" || !PLATAFORMAS_LOJA.has(dado.plataforma)) return null;
  const ambiente = AMBIENTES.has(dado.ambiente) ? dado.ambiente : "desconhecido";
  const tipoCompra = TIPOS_COMPRA.has(dado.tipo_compra) ? dado.tipo_compra : "desconhecido";
  const acao = ACOES_LOJA.has(dado.acao) ? dado.acao : null;
  return {
    ...registro(dado),
    concedeAcesso: dado.concede_acesso === true,
    ambiente,
    tipoCompra,
    precisaAcao: dado.precisa_acao === true || acao !== null,
    acao,
    confirmacao: CONFIRMACOES_LOJA.has(dado.confirmacao_loja) ? dado.confirmacao_loja : null,
  };
}

// Resposta do /minha -> estado confirmado da conta `usuarioId`.
export function normalizarAcesso(resumo, usuarioId, agora = Date.now()) {
  const origem = ORIGENS.has(resumo?.origem_acesso) ? resumo.origem_acesso : null;
  const lista = Array.isArray(resumo?.assinaturas_loja)
    ? resumo.assinaturas_loja.map(itemLoja).filter(Boolean).slice(0, MAX_ASSINATURAS_LOJA)
    : null;
  return {
    usuarioId: usuarioId == null ? null : String(usuarioId),
    confirmadoEm: agora,
    verificacao: "ok",
    acessoCompleto: resumo?.acesso_completo === true,
    // null = backend anterior a Etapa 2.2 (sem o campo).
    origem,
    assinaturaLoja: registro(resumo?.assinatura_loja),
    acessoConcedido: registro(resumo?.acesso_concedido),
    ultimaAssinatura: registro(resumo?.assinatura),
    // null = backend anterior a Etapa 3.2 (sem a lista): NAO significa "sem loja".
    assinaturasLoja: lista,
  };
}

function instante(valor) {
  if (!valor) return null;
  const ms = new Date(valor).getTime();
  return Number.isFinite(ms) ? ms : null;
}

// Fim conhecido do acesso confirmado: o maior fim entre as fontes que dao
// acesso. null = sem fim conhecido (empresa/permissao, registro sem data).
function fimDoAcesso(acesso) {
  const fontes = [];
  if (acesso.assinaturaLoja) fontes.push(acesso.assinaturaLoja);
  if (acesso.acessoConcedido) fontes.push(acesso.acessoConcedido);
  if (!fontes.length || acesso.origem === "empresa_ou_permissao" || acesso.origem === null) {
    return null;
  }
  let maior = null;
  for (const fonte of fontes) {
    const fim = instante(fonte.fim);
    if (fim === null) return null;
    maior = maior === null ? fim : Math.max(maior, fim);
  }
  return maior;
}

// Ate quando o estado confirmado vale sem nova confirmacao. null = nao vale.
export function validoAte(acesso, agora = Date.now()) {
  if (!acesso?.acessoCompleto) return null;
  const confirmadoEm = Number(acesso.confirmadoEm);
  // Estado salvo sem data de confirmacao (versao anterior do app): nao vale.
  if (!Number.isFinite(confirmadoEm) || confirmadoEm <= 0) return null;
  // Relogio voltou para antes da confirmacao: nao da para medir o tempo.
  if (agora < confirmadoEm - TOLERANCIA_RELOGIO_MS) return null;
  const limite = confirmadoEm + LIMITE_SEM_CONFIRMACAO_MS;
  const fim = fimDoAcesso(acesso);
  return fim === null ? limite : Math.min(fim, limite);
}

// Acesso que o app usa agora (so a interface: o backend continua conferindo
// o acesso nas rotas protegidas).
export function acessoVigente(acesso, agora = Date.now()) {
  const ate = validoAte(acesso, agora);
  return ate !== null && agora <= ate;
}

// Aplica o estado confirmado ao usuario, so se for da mesma conta.
export function aplicarAcessoAoUsuario(usuario, idDono, acesso) {
  if (!usuario || String(usuario.id) !== String(idDono)) return usuario;
  if (acesso?.usuarioId != null && String(acesso.usuarioId) !== String(usuario.id)) {
    return usuario;
  }
  return {
    ...usuario,
    plano: acesso.acessoCompleto ? PLANO_PREMIUM : PLANO_GRATUITO,
    acesso,
    loja_assinatura: undefined,
  };
}

// Falha ao consultar o /minha: mantem o ultimo estado confirmado DESTA conta
// e marca como nao verificado. Sem estado anterior, fica "desconhecido".
export function marcarAcessoNaoVerificado(usuario, idDono, agora = Date.now()) {
  if (!usuario || String(usuario.id) !== String(idDono)) return usuario;
  const anterior =
    usuario.acesso && String(usuario.acesso.usuarioId) === String(usuario.id)
      ? usuario.acesso
      : null;
  const acesso = anterior
    ? { ...anterior, verificacao: "falhou", falhouEm: agora }
    : { usuarioId: String(usuario.id), verificacao: "falhou", falhouEm: agora, acessoCompleto: false, desconhecido: true };
  return {
    ...usuario,
    acesso,
    plano: acessoVigente(acesso, agora) ? PLANO_PREMIUM : PLANO_GRATUITO,
  };
}

// Usuario lido do AsyncStorage ao abrir o app: descarta estado de acesso que
// nao seja da propria conta (e o plano antigo, que nao tinha dono). O plano
// salvo e recalculado a partir do acesso (nunca o contrario).
export function sanitizarUsuarioSalvo(usuario, agora = Date.now()) {
  if (!usuario) return usuario;
  const proprio =
    usuario.acesso && usuario.acesso.usuarioId != null &&
    String(usuario.acesso.usuarioId) === String(usuario.id);
  if (proprio) {
    return { ...usuario, plano: acessoVigente(usuario.acesso, agora) ? PLANO_PREMIUM : PLANO_GRATUITO };
  }
  const { acesso, loja_assinatura, ...resto } = usuario;
  return { ...resto, plano: PLANO_GRATUITO };
}

// Unica leitura de Premium do app (hasFullAccess usa esta). `usuario.plano`
// sozinho nao libera nada: cache de versao antiga, de backend antigo ou de
// outra conta nao tem dono nem validade.
export function usuarioTemPremium(usuario, agora = Date.now()) {
  if (!usuario?.acesso) return false;
  if (usuario.acesso.usuarioId == null || String(usuario.acesso.usuarioId) !== String(usuario.id)) return false;
  return acessoVigente(usuario.acesso, agora);
}

// Ordem das consultas ao /minha (Etapa 3.2). Respostas concorrentes (abertura
// do app, volta ao primeiro plano, compra, restauracao) podem chegar fora de
// ordem; vale a consulta INICIADA por ultimo que ja respondeu. A ordem e um
// contador em memoria (nao usa o relogio do aparelho).
//   const ordem = controle.iniciar();          // antes do GET
//   controle.aceitarSucesso(idConta, ordem)    // true = pode aplicar
//   controle.aceitarFalha(idConta, ordem)      // true = pode marcar "nao verificado"
export function criarControleConsultas() {
  let contador = 0;
  const ultimaAplicada = new Map(); // conta -> ordem do ultimo sucesso aplicado
  const chave = (id) => String(id);
  return {
    iniciar() {
      contador += 1;
      return contador;
    },
    aceitarSucesso(idConta, ordem) {
      if (!Number.isFinite(ordem)) return false;
      const ultima = ultimaAplicada.get(chave(idConta)) ?? 0;
      if (ordem <= ultima) return false;
      ultimaAplicada.set(chave(idConta), ordem);
      return true;
    },
    // Falha nao traz dado: so marca "nao verificado" se nenhuma consulta
    // posterior ja confirmou o estado.
    aceitarFalha(idConta, ordem) {
      if (!Number.isFinite(ordem)) return false;
      return ordem > (ultimaAplicada.get(chave(idConta)) ?? 0);
    },
    esquecer(idConta) {
      ultimaAplicada.delete(chave(idConta));
    },
  };
}

// Etapa 3.3 — decisao comercial aprovada: com PAGAMENTO PENDENTE regularizavel
// numa loja, o app nao oferece nova assinatura (a loja pode voltar a cobrar a
// pendente: cobranca dupla). Gerenciar e restaurar continuam liberados. Regra
// unica para o Perfil, o paywall e o comprar() (services/compras.js).
// - So pagamento pendente bloqueia. Item "verificar_assinatura" (dado
//   incompleto) NAO bloqueia: nao e algo que a pessoa regulariza na loja, e
//   bloquear por ele poderia impedir a compra para sempre.
// - Vale a pendencia de qualquer loja da conta (a cobranca dupla acontece do
//   mesmo jeito se a nova compra for na outra loja).
// - Sai sozinho: quando o /minha deixar de listar a pendencia (pagamento
//   aprovado, assinatura encerrada), a compra volta a ser oferecida.
// - Backend anterior a 3.2 (sem a lista): usa so o registro legado; sem
//   nenhum dado, nao bloqueia.
// Devolve null ou { motivo: "pagamento_pendente", plataforma }.
export function bloqueioNovaAssinatura(acesso) {
  if (!acesso || typeof acesso !== "object" || acesso.desconhecido) return null;
  if (Array.isArray(acesso.assinaturasLoja)) {
    const item = acesso.assinaturasLoja.find(
      (a) => a && PLATAFORMAS_LOJA.has(a.plataforma) && (a.acao === "regularizar_pagamento" || a.status === "pagamento_pendente"),
    );
    return item ? { motivo: "pagamento_pendente", plataforma: item.plataforma } : null;
  }
  const ultima = acesso.ultimaAssinatura;
  if (ultima && PLATAFORMAS_LOJA.has(ultima.plataforma) && ultima.status === "pagamento_pendente") {
    return { motivo: "pagamento_pendente", plataforma: ultima.plataforma };
  }
  return null;
}

// Texto do bloqueio para a tela. `plataformaAparelho` decide se da para abrir
// o gerenciamento daqui (assinatura da App Store so abre num aparelho Apple).
export function textoBloqueioNovaAssinatura(bloqueio) {
  const loja = LOJAS[bloqueio?.plataforma] ?? LOJAS.android;
  return {
    titulo: "Pagamento pendente",
    mensagem: `Há uma assinatura com pagamento pendente ${loja.na}. Para não ser cobrado duas vezes, regularize ou cancele essa assinatura antes de assinar de novo: acesse ${loja.caminhoAssinaturas}. Se você já resolveu, toque em "Restaurar compras" ou aguarde alguns instantes.`,
  };
}

function data(valor) {
  const ms = instante(valor);
  if (ms === null) return null;
  const d = new Date(ms);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

const STATUS_COM_LOJA = PLATAFORMAS_LOJA;

const ROTULO_TIPO = {
  comercial: "Assinatura comercial",
  teste: "Compra de teste",
  desconhecido: "Tipo não confirmado",
};

// Uma assinatura de loja da lista -> texto do Perfil. Nunca promete o que o
// backend nao confirmou.
export function descreverAssinaturaLoja(item) {
  const loja = LOJAS[item.plataforma];
  const fim = data(item.fim);
  let descricao;
  if (item.status === "pagamento_pendente") {
    descricao = `Pagamento pendente ${loja.na}. Enquanto não for regularizado, esta assinatura não libera acesso e a loja pode tentar cobrar de novo. Para resolver, acesse ${loja.caminhoAssinaturas}.`;
  } else if (item.acao === "verificar_assinatura") {
    descricao = `Não foi possível confirmar a situação desta assinatura ${loja.na}; ela não libera acesso até ser confirmada. Confira em ${loja.caminhoAssinaturas} ou fale com o suporte.`;
  } else if (!item.concedeAcesso) {
    descricao = item.tipoCompra === "teste"
      ? "Compra de teste: não libera acesso nesta conta."
      : `Esta assinatura ${loja.na} não libera acesso nesta conta no momento.`;
  } else if (item.status === "cancelada" || !item.renovacaoAutomatica) {
    descricao = fim
      ? `Renovação automática desligada. Vale até ${fim}.`
      : "Renovação automática desligada.";
  } else {
    descricao = fim
      ? `Ativa ${loja.na}, com renovação em ${fim}. A cobrança e o cancelamento ficam ${loja.com}.`
      : `Ativa ${loja.na}. A cobrança e o cancelamento ficam ${loja.com}.`;
  }
  const avisos = [];
  if (item.plataforma === "android" && (item.confirmacao === "pendente" || item.confirmacao === "falhou")) {
    avisos.push("A confirmação desta compra com o Google Play ainda não foi concluída.");
  }
  if (item.tipoCompra === "desconhecido") {
    avisos.push("O ambiente desta compra (produção ou teste) não foi confirmado pela loja.");
  }
  return {
    titulo: `${loja.nome} · ${ROTULO_TIPO[item.tipoCompra] ?? ROTULO_TIPO.desconhecido}`,
    descricao,
    aviso: avisos.length ? avisos.join(" ") : null,
    precisaAcao: item.precisaAcao,
    tipoCompra: item.tipoCompra,
    plataformaLoja: item.plataforma,
    acao: "gerenciar",
  };
}

// Itens da lista que nao repetem o que o cartao principal ja descreve.
function itensExtrasDaLoja(acesso, principal) {
  if (!Array.isArray(acesso?.assinaturasLoja)) return [];
  let pulouPrincipal = false;
  return acesso.assinaturasLoja
    .filter((item) => {
      // O cartao principal ja fala da assinatura de loja que da o acesso.
      if (
        !pulouPrincipal && principal &&
        item.concedeAcesso && !item.precisaAcao &&
        item.plataforma === principal.plataforma &&
        item.status === principal.status &&
        String(item.fim ?? "") === String(principal.fim ?? "")
      ) {
        pulouPrincipal = true;
        return false;
      }
      return true;
    })
    .map(descreverAssinaturaLoja);
}

// Complemento das descricoes de acesso que NAO vem da loja (manual,
// corporativo, empresa): nunca afirma que nao ha cobranca na loja.
function complementoLoja(acesso) {
  const lista = acesso?.assinaturasLoja;
  if (!Array.isArray(lista)) {
    return " Se você também assinou pelo app, essa assinatura continua sendo cobrada pela loja até ser cancelada nela.";
  }
  if (lista.length) return " Há também assinatura de loja nesta conta (veja abaixo).";
  return " Nenhuma assinatura de loja está vinculada a esta conta no Lingueto.";
}

// Descricao do plano para o Perfil.
// Devolve { estado, titulo, descricao, aviso, acao, plataformaLoja, assinaturasLoja }:
//   acao: "assinar" | "gerenciar" | "verificar" | null
//   plataformaLoja: "ios" | "android" quando acao = "gerenciar"
//   assinaturasLoja: [{ titulo, descricao, aviso, precisaAcao, tipoCompra,
//                       plataformaLoja, acao }] — assinaturas de loja alem da
//                       do cartao principal (Etapa 3.2). Vazia em backend antigo.
export function descreverAcesso(acesso, agora = Date.now()) {
  const principal = descreverAcessoPrincipal(acesso, agora);
  const lojaPrincipal = principal.acao === "gerenciar" && acesso?.origem === "loja" ? acesso.assinaturaLoja : null;
  return { ...principal, assinaturasLoja: itensExtrasDaLoja(acesso, lojaPrincipal) };
}

function descreverAcessoPrincipal(acesso, agora) {
  const avisoNaoVerificado =
    acesso?.verificacao === "falhou" && !acesso?.desconhecido
      ? "Não foi possível confirmar seu plano agora. Mostrando o último estado confirmado."
      : null;

  if (!acesso || acesso.desconhecido) {
    return {
      estado: "desconhecido",
      titulo: "Plano não verificado",
      descricao: acesso?.verificacao === "falhou"
        ? "Não foi possível consultar o seu plano agora. Confira sua conexão e tente de novo."
        : "Consultando o seu plano…",
      aviso: null,
      acao: acesso?.verificacao === "falhou" ? "verificar" : null,
      plataformaLoja: null,
    };
  }

  if (!acessoVigente(acesso, agora)) {
    const ultima = acesso.ultimaAssinatura;
    const loja = ultima && STATUS_COM_LOJA.has(ultima.plataforma) ? LOJAS[ultima.plataforma] : null;
    if (acesso.acessoCompleto) {
      // Confirmado antes, mas o fim conhecido ou o limite offline ja passou
      // (ou o relogio do aparelho mudou) e nao deu para conferir de novo.
      return {
        estado: "desconhecido",
        titulo: "Plano não verificado",
        descricao: "Não foi possível confirmar seu plano recentemente. Conecte-se à internet para atualizar.",
        aviso: null,
        acao: "verificar",
        plataformaLoja: null,
      };
    }
    // Com a lista da Etapa 3.2, a pendencia aparece nos itens (com o botao
    // da loja certa); o texto abaixo e so para backend antigo.
    if (loja && ultima.status === "pagamento_pendente" && !Array.isArray(acesso.assinaturasLoja)) {
      return {
        estado: "pagamento_pendente",
        titulo: "Plano Gratuito",
        descricao: `Há uma assinatura com pagamento pendente ${loja.na}. Para regularizar, acesse ${loja.caminhoAssinaturas}.`,
        aviso: avisoNaoVerificado,
        acao: null,
        plataformaLoja: null,
      };
    }
    if (ultima && (ultima.status === "expirada" || ultima.status === "revogada")) {
      const fim = data(ultima.fim);
      return {
        estado: "expirada",
        titulo: "Plano Gratuito",
        descricao: fim
          ? `Seu acesso Premium terminou em ${fim}. Assine de novo para desbloquear todos os cursos.`
          : "Seu acesso Premium terminou. Assine de novo para desbloquear todos os cursos.",
        aviso: avisoNaoVerificado,
        acao: "assinar",
        plataformaLoja: null,
      };
    }
    const comPendencia = Array.isArray(acesso.assinaturasLoja) && acesso.assinaturasLoja.some((a) => a.precisaAcao);
    return {
      estado: "gratuito",
      titulo: "Plano Gratuito",
      descricao: comPendencia
        ? "Há uma assinatura de loja nesta conta que precisa de atenção (veja abaixo)."
        : "Desbloqueie todos os cursos, níveis e aulas.",
      aviso: avisoNaoVerificado,
      // Com pagamento pendente na loja, oferecer nova assinatura poderia gerar
      // cobranca dupla (mesma regra do paywall e do comprar: Etapa 3.3).
      acao: bloqueioNovaAssinatura(acesso) ? null : "assinar",
      plataformaLoja: null,
    };
  }

  if (acesso.origem === "loja" && acesso.assinaturaLoja && STATUS_COM_LOJA.has(acesso.assinaturaLoja.plataforma)) {
    const al = acesso.assinaturaLoja;
    const loja = LOJAS[al.plataforma];
    const fim = data(al.fim);
    if (al.status === "pagamento_pendente") {
      return {
        estado: "pagamento_pendente",
        titulo: "Premium · pagamento pendente",
        descricao: `${loja.nome} não conseguiu concluir a cobrança da renovação. Atualize a forma de pagamento ${loja.na} para não perder o acesso.`,
        aviso: avisoNaoVerificado,
        acao: "gerenciar",
        plataformaLoja: al.plataforma,
      };
    }
    if (al.status === "cancelada" || !al.renovacaoAutomatica) {
      return {
        estado: "cancelada_vigente",
        titulo: fim ? `Premium até ${fim}` : "Premium · renovação desligada",
        descricao: `A renovação automática está desligada. O acesso continua até o fim do período pago; para reativar, use ${loja.nome}.`,
        aviso: avisoNaoVerificado,
        acao: "gerenciar",
        plataformaLoja: al.plataforma,
      };
    }
    return {
      estado: "loja_ativa",
      titulo: "Plano Premium",
      descricao: fim
        ? `Assinatura ${loja.na}, com renovação em ${fim}. A cobrança, a troca de plano e o cancelamento ficam ${loja.com}.`
        : `Assinatura ${loja.na}. A cobrança, a troca de plano e o cancelamento ficam ${loja.com}.`,
      aviso: avisoNaoVerificado,
      acao: "gerenciar",
      plataformaLoja: al.plataforma,
    };
  }

  if (acesso.origem === "concedido" && acesso.acessoConcedido) {
    const fim = data(acesso.acessoConcedido.fim);
    if (acesso.acessoConcedido.idProduto === "demo_manual") {
      return {
        estado: "demo_manual",
        titulo: "Premium · acesso de demonstração",
        descricao: `Acesso liberado pela equipe do Lingueto${fim ? ` até ${fim}` : ""}. Este acesso não depende de assinatura em loja.${complementoLoja(acesso)}`,
        aviso: avisoNaoVerificado,
        acao: null,
        plataformaLoja: null,
      };
    }
    return {
      estado: "corporativo",
      titulo: "Premium · acesso corporativo",
      descricao: `Acesso concedido por contrato corporativo${fim ? ` até ${fim}` : ""}. Este acesso não depende de assinatura em loja.${complementoLoja(acesso)}`,
      aviso: avisoNaoVerificado,
      acao: null,
      plataformaLoja: null,
    };
  }

  if (acesso.origem === "empresa_ou_permissao") {
    return {
      estado: "empresa_ou_permissao",
      titulo: "Premium · acesso pela empresa",
      descricao: `Seu acesso foi liberado pela sua empresa ou por permissão da equipe do Lingueto. Este acesso não depende de assinatura em loja.${complementoLoja(acesso)}`,
      aviso: avisoNaoVerificado,
      acao: null,
      plataformaLoja: null,
    };
  }

  // Backend sem origem_acesso (anterior a 2.2): Premium sem detalhar a fonte.
  return {
    estado: "premium",
    titulo: "Plano Premium",
    descricao: "Todas as lições, cursos e níveis estão liberados na sua conta.",
    aviso: avisoNaoVerificado,
    acao: null,
    plataformaLoja: null,
  };
}

// Atualizacao do acesso com controle de frequencia e presa a sessao.
//   buscar(sessao) -> Promise<resumo do /minha>
//   aplicar(sessao, resumo, ordem) / falhar(sessao, erro, ordem): chamados so
//   se a sessao ainda for valida. `ordem` vem de controle.iniciar() (se
//   houver controle), tirada ANTES do GET.
export function criarAtualizadorAcesso({
  buscar,
  aplicar,
  falhar,
  sessaoValida,
  controle = null,
  intervaloMinimoMs = 60_000,
  agora = () => Date.now(),
}) {
  let emCurso = null; // { sessao, promessa }
  let ultima = { sessao: null, em: 0 };

  function atualizar(sessao, { forcar = false } = {}) {
    if (!sessao || !sessaoValida(sessao)) return Promise.resolve(false);
    if (emCurso && emCurso.sessao === sessao) return emCurso.promessa;
    if (!forcar && ultima.sessao === sessao && agora() - ultima.em < intervaloMinimoMs) {
      return Promise.resolve(false);
    }
    ultima = { sessao, em: agora() };
    let promessa = null;
    promessa = (async () => {
      // Garante que o corpo rode depois de `emCurso` ser gravado abaixo.
      await null;
      const ordem = controle ? controle.iniciar() : null;
      try {
        const resumo = await buscar(sessao);
        if (!sessaoValida(sessao)) return false;
        aplicar(sessao, resumo, ordem);
        return true;
      } catch (erro) {
        if (sessaoValida(sessao)) falhar(sessao, erro, ordem);
        return false;
      } finally {
        if (emCurso?.promessa === promessa) emCurso = null;
      }
    })();
    emCurso = { sessao, promessa };
    return promessa;
  }

  return { atualizar };
}

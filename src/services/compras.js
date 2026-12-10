import { Platform } from "react-native";
import { obterSessaoAtual, sessaoValida } from "./api";
import {
  buscarIdentidadeCompra,
  buscarMinhaAssinatura,
  uuidValido,
  validarCompra,
} from "./assinaturas";
import {
  CODIGOS_DEFINITIVOS,
  CompraError,
  erroDaApi,
  erroPendente,
} from "./errosCompra";
import * as loja from "./iap";
import { bloqueioNovaAssinatura, textoBloqueioNovaAssinatura } from "./acessoPremium";

// Processador central de compras (Etapa 3.1).
//
// Toda compra que a loja entrega passa por processarCompra(), venha ela da
// folha de compra, do purchaseUpdatedListener, do "Restaurar compras" ou da
// reconciliacao ao abrir o app. Ali ficam, num lugar so:
//   - a deduplicacao (Android: purchaseToken completo; iOS: transactionId),
//     com escopo na sessao de login e na conta (contexto);
//   - a checagem de dono pela identidade que a loja devolve (complementar: o
//     backend continua sendo a autoridade de titularidade);
//   - a validacao no backend e a consulta do acesso;
//   - a politica de finalizacao (ver finalizar()).
//
// Contexto = sessao de login + conta. E criado pelo AuthContext no login e
// encerrado no logout/troca de conta; trabalho de um contexto encerrado nao
// envia nada ao backend, nao finaliza transacao e nao altera a interface.

const ESPERA_EVENTO_MS = 8000;
let esperaEventoMs = ESPERA_EVENTO_MS;
const MAX_COMPRAS_RESTAURACAO = 5;
const MAX_COMPRAS_RECONCILIACAO = 5;
const CONFIRMACOES = new Set(["confirmada", "pendente", "falhou", "nao_aplicavel"]);

// Cache de desfechos (Etapa 3.2). Separado da deduplicacao concorrente
// (emProcessamento): serve so para o mesmo evento repetido da loja nao gerar
// outro POST nem outro alerta logo em seguida. Nada fica guardado para sempre:
//   - registrada: 10 min (reentregas do StoreKit/listener);
//   - recusas (revisao, teste nao autorizado, outra conta, atualizar app):
//     2 min — tempo de o suporte resolver e de a pessoa tocar em "Restaurar".
// "Restaurar compras" ignora o cache (revalidar: true) e consulta o backend de
// novo; o aviso de revisao nao se repete porque o AuthContext guarda o
// protocolo ja avisado por conta.
export const CACHE_REGISTRADA_MS = 10 * 60 * 1000;
export const CACHE_RECUSA_MS = 2 * 60 * 1000;
export const MAX_CACHE_DESFECHOS = 50;
let relogio = () => Date.now();

const ehAndroid = () => Platform.OS === "android";

let contextoAtivo = null;
// Reserva sincrona da operacao iniciada pela pessoa (compra ou restauracao).
// Gravada ANTES de qualquer await: dois toques no mesmo instante nao abrem
// duas operacoes.
let operacao = null;
// Compra aberta na folha da loja, esperando o evento do observador.
let espera = null;
let sequencia = 0;

function erroSessao() {
  return new CompraError(
    "Sua sessão foi encerrada. Entre novamente na sua conta para continuar.",
    "sessao_encerrada",
  );
}

function erroOutraConta() {
  return new CompraError(
    "Esta assinatura pertence a outra conta do Lingueto. Entre na conta usada na compra para ter acesso.",
    "outra_conta",
  );
}

// marcarConsultaAcesso(): opcional; chamado ANTES de cada GET /minha feito
// aqui, e o valor devolvido vai junto para aoAcesso(ctx, resumo, marca). O
// AuthContext usa para descartar resposta mais antiga que chegue depois de
// uma mais nova (Etapa 3.2).
// acessoAntesDaCompra(): opcional (Etapa 3.3); devolve o estado de acesso
// mais recente da conta (formato de normalizarAcesso) para o comprar()
// conferir pagamento pendente na loja ANTES de abrir a folha de compra.
export function criarContextoCompras({ usuarioId, aoAcesso, aoResultadoEmSegundoPlano, marcarConsultaAcesso, acessoAntesDaCompra } = {}) {
  sequencia += 1;
  return {
    id: sequencia,
    sessao: obterSessaoAtual(),
    usuarioId: usuarioId == null ? null : String(usuarioId),
    identidade: null,
    identidadePromise: null,
    emProcessamento: new Map(),
    // chave -> { r, expiraEm }. Limitado (MAX_CACHE_DESFECHOS) e com validade.
    concluidas: new Map(),
    encerrado: false,
    pararObservadores: null,
    aoAcesso,
    aoResultadoEmSegundoPlano,
    marcarConsultaAcesso,
    acessoAntesDaCompra,
  };
}

export function contextoValido(ctx) {
  if (!ctx || ctx.encerrado || ctx !== contextoAtivo || !sessaoValida(ctx.sessao)) return false;
  const dono = ctx.sessao.usuarioId;
  return dono == null || ctx.usuarioId == null || dono === ctx.usuarioId;
}

// UUID da conta do contexto (GET /assinaturas/identidade-compra), guardado so
// em memoria e so para este contexto. Falha nao fica guardada: a proxima
// chamada tenta de novo.
export async function obterIdentidade(ctx) {
  if (!contextoValido(ctx)) throw erroSessao();
  if (ctx.identidade) return ctx.identidade;
  if (!ctx.identidadePromise) {
    ctx.identidadePromise = buscarIdentidadeCompra({ sessao: ctx.sessao })
      .then((identificador) => {
        if (contextoValido(ctx)) ctx.identidade = identificador;
        return identificador;
      })
      .finally(() => {
        ctx.identidadePromise = null;
      });
  }
  const identificador = await ctx.identidadePromise;
  if (!contextoValido(ctx)) throw erroSessao();
  return identificador;
}

function resultado(tipo, chave, extra = {}) {
  return { tipo, chave, definitivo: false, ...extra };
}

function lerCache(ctx, chave) {
  const item = ctx.concluidas.get(chave);
  if (!item) return null;
  if (item.expiraEm <= relogio()) {
    ctx.concluidas.delete(chave);
    return null;
  }
  return item.r;
}

function gravarCache(ctx, chave, r) {
  if (!r.definitivo || ctx.encerrado || !contextoValido(ctx)) return;
  const validade = r.tipo === "registrada" ? CACHE_REGISTRADA_MS : CACHE_RECUSA_MS;
  ctx.concluidas.delete(chave);
  ctx.concluidas.set(chave, { r, expiraEm: relogio() + validade });
  // Map guarda a ordem de insercao: o primeiro e o mais antigo.
  while (ctx.concluidas.size > MAX_CACHE_DESFECHOS) {
    ctx.concluidas.delete(ctx.concluidas.keys().next().value);
  }
}

// Processa UMA compra da loja. Nunca lanca: devolve o desfecho.
//   tipo: "registrada" | "pendente_pagamento" | "outra_conta" | "recusada" |
//         "falha_temporaria" | "sessao_encerrada" | "ignorada"
// Duas camadas, independentes:
//   - emProcessamento: a mesma transacao em curso e compartilhada (nunca dois
//     POSTs simultaneos), inclusive na revalidacao;
//   - concluidas: cache curto de desfechos definitivos (ver CACHE_*). Com
//     revalidar: true (Restaurar compras) o cache e ignorado e o backend e
//     consultado de novo — revisao resolvida pelo suporte, testador
//     autorizado depois da recusa, renovacao/cancelamento/recuperacao.
export function processarCompra(
  ctx,
  compra,
  { origem = "observador", consultarAcesso = true, revalidar = false } = {},
) {
  if (!contextoValido(ctx)) {
    return Promise.resolve(resultado("sessao_encerrada", null, { erro: erroSessao() }));
  }
  const chave = loja.compraDoLingueto(compra) ? loja.chaveDaTransacao(compra) : null;
  if (!chave) return Promise.resolve(resultado("ignorada", null, { definitivo: true }));

  const emCurso = ctx.emProcessamento.get(chave);
  if (emCurso) return emCurso;
  if (revalidar) {
    // Um desfecho antigo nao sobrevive a revalidacao, nem se ela falhar.
    ctx.concluidas.delete(chave);
  } else {
    const concluida = lerCache(ctx, chave);
    if (concluida) return Promise.resolve(concluida);
  }

  const promessa = executar(ctx, compra, chave, { origem, consultarAcesso })
    .catch((erro) => resultado("falha_temporaria", chave, { erro: erroDaApi(erro, "validacao") }))
    .then((r) => {
      // Desfecho de um contexto que acabou no meio do caminho nao sai daqui.
      if (r.tipo !== "sessao_encerrada" && !contextoValido(ctx)) {
        return resultado("sessao_encerrada", chave, { erro: erroSessao() });
      }
      gravarCache(ctx, chave, r);
      return r;
    })
    .finally(() => {
      if (ctx.emProcessamento.get(chave) === promessa) ctx.emProcessamento.delete(chave);
    });
  ctx.emProcessamento.set(chave, promessa);
  return promessa;
}

async function executar(ctx, compra, chave, { consultarAcesso }) {
  if (loja.compraPendente(compra)) {
    // Android sem pagamento: nao valida nem confirma. A mesma compra volta
    // pelo observador/reconciliacao quando o pagamento cair.
    return resultado("pendente_pagamento", chave, { erro: erroPendente() });
  }

  // Compra com identidade: so segue se for a desta conta. Nada vai ao
  // backend, nada e finalizado e nada e concedido quando e de outra conta.
  const identidadeDaLoja = loja.identidadeDaCompra(compra);
  if (identidadeDaLoja) {
    let minha;
    try {
      minha = await obterIdentidade(ctx);
    } catch (erro) {
      const traduzido = erroDaApi(erro, "identidade");
      return resultado(
        traduzido.code === "sessao_encerrada" ? "sessao_encerrada" : "falha_temporaria",
        chave,
        { erro: traduzido },
      );
    }
    if (!uuidValido(identidadeDaLoja) || identidadeDaLoja.toLowerCase() !== minha) {
      return resultado("outra_conta", chave, { definitivo: true, erro: erroOutraConta() });
    }
  }
  // Sem identidade (compra anterior a Etapa 3.1): vai ao backend, que
  // respeita o vinculo registrado ou manda para revisao assistida.

  if (!contextoValido(ctx)) return resultado("sessao_encerrada", chave, { erro: erroSessao() });

  let validacao;
  try {
    validacao = await validarCompra(compra, { sessao: ctx.sessao });
  } catch (erro) {
    const traduzido = erroDaApi(erro, "validacao");
    if (traduzido.code === "sessao_encerrada") {
      return resultado("sessao_encerrada", chave, { erro: traduzido });
    }
    if (CODIGOS_DEFINITIVOS.has(traduzido.code)) {
      return resultado(traduzido.code === "outra_conta" ? "outra_conta" : "recusada", chave, {
        definitivo: true,
        erro: traduzido,
      });
    }
    return resultado("falha_temporaria", chave, { erro: traduzido });
  }

  // A sessao pode ter acabado durante o POST: o registro no backend ja
  // aconteceu (e e idempotente), mas nada e finalizado nem mostrado.
  if (!contextoValido(ctx)) return resultado("sessao_encerrada", chave, { erro: erroSessao() });

  const confirmacao = CONFIRMACOES.has(validacao?.confirmacao_loja)
    ? validacao.confirmacao_loja
    : null;
  const finalizacao = await finalizar(ctx, compra, confirmacao);
  if (finalizacao === "adiada" || !contextoValido(ctx)) {
    return resultado("sessao_encerrada", chave, { erro: erroSessao(), finalizacao });
  }

  let resumo = null;
  if (consultarAcesso) {
    const marca = ctx.marcarConsultaAcesso?.() ?? null;
    try {
      resumo = await buscarMinhaAssinatura({ sessao: ctx.sessao });
    } catch {
      resumo = null;
    }
    if (!contextoValido(ctx)) return resultado("sessao_encerrada", chave, { erro: erroSessao(), finalizacao });
    if (resumo) ctx.aoAcesso?.(ctx, resumo, marca);
  }

  return resultado("registrada", chave, {
    // iOS: se o finish falhou, a transacao volta e precisa poder ser
    // processada de novo (a validacao e idempotente).
    definitivo: finalizacao !== "falhou",
    confirmacao,
    finalizacao,
    resumo,
    acessoConfirmado: resumo !== null,
    acessoCompleto: resumo?.acesso_completo === true,
  });
}

// Politica de finalizacao, depois de o backend registrar a compra (201):
// - iOS: finishTransaction. O registro e duravel e legitimo mesmo quando nao
//   concede Premium (ex.: assinatura ja expirada). Falha aqui so faz a
//   transacao voltar, e a validacao e idempotente.
// - Android: quem confirma (acknowledge) e o backend. O app NAO chama
//   finishTransaction em nenhum caso:
//     confirmada  -> ja confirmada;
//     pendente    -> pagamento nao caiu; nao se confirma;
//     falhou      -> o backend reconcilia e tenta de novo;
//     nao_aplicavel / ausente -> backend sem o contrato da Etapa 2.2 (ou
//       resposta inesperada): incompatibilidade. Nao se presume que confirmar
//       e seguro; fica registrado para diagnostico.
// Compras recusadas, de outra conta ou pendentes nunca chegam aqui.
//
// Sessao (Etapa 3.2): o contexto e conferido IMEDIATAMENTE antes do
// finishTransaction. Se a pessoa saiu ou trocou de conta, a transacao nao e
// finalizada ("adiada"): o StoreKit a reentrega e ela e processada na conta
// certa. Um finishTransaction ja iniciado no codigo nativo NAO pode ser
// interrompido; se o logout acontecer durante ele, o resultado so deixa de
// ser entregue a interface (a transacao fica finalizada, o registro no
// backend ja existe e pertence a conta que validou).
async function finalizar(ctx, compra, confirmacao) {
  if (ehAndroid()) {
    if (confirmacao === null || confirmacao === "nao_aplicavel") {
      if (typeof __DEV__ !== "undefined" && __DEV__) {
        console.warn("[compras] validar-compra sem confirmacao_loja utilizavel no Android:", confirmacao);
      }
      return "incompativel";
    }
    return "backend";
  }
  if (!contextoValido(ctx)) return "adiada";
  try {
    await loja.finalizarTransacaoIOS(compra);
    return "finalizada";
  } catch {
    return "falhou";
  }
}

// ---------------------------------------------------------------------------
// Observadores
// ---------------------------------------------------------------------------

function tratarEvento(registro, compra) {
  const ctx = registro.ctx;
  // Contexto encerrado: nao processa nem finaliza; a loja entrega de novo
  // (iOS) ou a reconciliacao encontra (Android) na conta certa.
  if (registro.removido || !contextoValido(ctx)) return;
  if (!loja.compraDoLingueto(compra)) return;

  const alvo =
    espera && espera.ctx === ctx && espera.aceita(compra) ? espera : null;
  processarCompra(ctx, compra, { origem: "observador" }).then((r) => {
    if (alvo) alvo.resolver(r);
    else if (!registro.removido && contextoValido(ctx)) ctx.aoResultadoEmSegundoPlano?.(r, "observador");
  });
}

// Produto(s) que o erro da loja informa, quando informa. O PurchaseError do
// expo-iap 5.6.3 tem productId/productIds OPCIONAIS: o nativo so os preenche
// em alguns erros (ex.: produto nao encontrado). Nao ha identificador da
// operacao/pedido no erro.
function produtosDoErro(erro) {
  const bruto = erro?.causa ?? erro;
  const lista = [];
  if (typeof bruto?.productId === "string" && bruto.productId) lista.push(bruto.productId);
  if (Array.isArray(bruto?.productIds)) lista.push(...bruto.productIds.filter((p) => typeof p === "string" && p));
  return lista;
}

function tratarErroDaLoja(registro, erro) {
  if (registro.removido || !contextoValido(registro.ctx)) return;
  // So vale para a compra cuja folha esta aberta agora: erro atrasado de uma
  // compra anterior nao encerra uma compra nova. Se o erro disser de qual
  // produto e, e for outro, tambem e ignorado. Limite conhecido: erro SEM
  // produto que chegue atrasado enquanto outra folha esta aberta ainda
  // encerra a espera da tela; a compra, se aprovada, continua chegando pelo
  // observador e e processada em segundo plano (nada se perde nem e
  // concedido a mais).
  if (!espera || espera.ctx !== registro.ctx || !espera.naLoja) return;
  const produtos = produtosDoErro(erro);
  if (produtos.length && !produtos.includes(espera.sku)) return;
  espera.falhar(erro);
}

// Liga as compras ao contexto (login). Registra os observadores (antes de
// conectar, para o StoreKit nao perder as transacoes reentregues na conexao)
// e, no Android, reconcilia as compras que ficaram sem processar.
//   temAcesso(): o app ja tem Premium confirmado para esta conta?
export function ativarContextoCompras(ctx, { temAcesso = () => false } = {}) {
  if (contextoAtivo && contextoAtivo !== ctx) encerrarContextoCompras(contextoAtivo);
  contextoAtivo = ctx;
  if (!loja.COMPRA_SUPORTADA || !ctx.sessao) return;

  const registro = { ctx, removido: false };
  try {
    const parar = loja.registrarObservadores({
      aoComprar: (compra) => tratarEvento(registro, compra),
      aoFalhar: (erro) => tratarErroDaLoja(registro, erro),
    });
    ctx.pararObservadores = () => {
      registro.removido = true;
      parar();
    };
  } catch {
    // Build sem o modulo nativo do expo-iap: sem compra, o resto do app segue.
    return;
  }

  loja
    .conectar()
    .then(() => reconciliar(ctx, { temAcesso }))
    .catch(() => {});
}

export function encerrarContextoCompras(ctx) {
  if (!ctx) return;
  ctx.encerrado = true;
  ctx.pararObservadores?.();
  ctx.pararObservadores = null;
  if (contextoAtivo === ctx) contextoAtivo = null;
  if (espera?.ctx === ctx) espera.falhar(erroSessao());
}

// Android: o Google nao reentrega ao conectar uma compra que ficou sem
// confirmar (backend fora do ar, app fechado no meio), e reembolsa sozinho
// em 3 dias. Cada abertura do app (por contexto) procura:
//   - compras pagas e nao confirmadas;
//   - compras ja confirmadas com o identificador desta conta, quando o app
//     ainda nao tem Premium confirmado (acesso que nao chegou a interface).
// iOS: as transacoes nao finalizadas chegam sozinhas pelo listener.
export async function reconciliar(ctx, { temAcesso = () => false } = {}) {
  if (!ehAndroid() || !contextoValido(ctx)) return [];
  let compras;
  try {
    compras = await loja.buscarComprasDaLoja();
  } catch {
    return [];
  }
  const candidatas = compras
    .filter((c) => c.purchaseState === "purchased")
    .filter((c) => !c.isAcknowledgedAndroid || (!temAcesso() && loja.identidadeDaCompra(c)))
    .slice(0, MAX_COMPRAS_RECONCILIACAO);

  const resultados = [];
  for (const compra of candidatas) {
    if (!contextoValido(ctx)) break;
    const r = await processarCompra(ctx, compra, { origem: "reconciliacao" });
    resultados.push(r);
    if (contextoValido(ctx)) ctx.aoResultadoEmSegundoPlano?.(r, "reconciliacao");
  }
  return resultados;
}

// ---------------------------------------------------------------------------
// Compra iniciada pela pessoa
// ---------------------------------------------------------------------------

function criarEspera(ctx, sku, identidade) {
  let resolverPromessa;
  let rejeitarPromessa;
  let encerrada = false;
  let timer = null;
  const promessa = new Promise((resolve, reject) => {
    resolverPromessa = resolve;
    rejeitarPromessa = reject;
  });
  promessa.catch(() => {});
  const fechar = () => {
    encerrada = true;
    if (timer) clearTimeout(timer);
  };
  return {
    ctx,
    sku,
    naLoja: false,
    // A compra desta folha volta com a identidade enviada no pedido; isso a
    // separa de renovacoes e de compras antigas do mesmo produto.
    aceita(compra) {
      if (encerrada || compra?.productId !== sku) return false;
      const id = loja.identidadeDaCompra(compra);
      return !!id && id.toLowerCase() === identidade;
    },
    resolver(r) {
      if (encerrada) return;
      fechar();
      resolverPromessa(r);
    },
    falhar(erro) {
      if (encerrada) return;
      fechar();
      rejeitarPromessa(erro);
    },
    aguardar(ms) {
      if (!encerrada) timer = setTimeout(() => this.resolver(null), ms);
      return promessa;
    },
    cancelar: fechar,
    promessa,
  };
}

const DA_ESPERA = Symbol("resultado-do-observador");

// Resultado do processador -> resposta para a tela (ou CompraError).
// Contexto encerrado nunca entrega resultado a tela.
function paraTela(ctx, r) {
  if (!contextoValido(ctx)) throw erroSessao();
  if (r === null) return { tipo: "aguardando_loja" };
  if (r.tipo === "registrada") return r;
  if (r.erro) throw r.erro;
  throw new CompraError("Não foi possível concluir a compra. Tente novamente.", "loja");
}

// Abre a folha da loja para `plano` (o `compra` de um plano de buscarPlanos)
// e devolve:
//   { tipo: "registrada", acessoConfirmado, acessoCompleto, confirmacao, ... }
//   { tipo: "aguardando_loja" }  (a loja nao entregou a compra a tempo; se ela
//                                 for aprovada, o observador processa)
// ou lanca CompraError (cancelada, pendente, outra_conta, recusas, falhas...).
// Ordem: reservar -> sessao -> identidade (UUID) -> sessao -> loja.
// Etapa 3.3: pagamento pendente regularizavel na loja bloqueia a compra nova
// em qualquer ponto de entrada (regra em acessoPremium.bloqueioNovaAssinatura).
// O estado vem do contexto (o AuthContext consulta o /minha na hora e, sem
// conexao, usa o ultimo estado confirmado desta conta). Sem o gancho ou sem
// estado conhecido, nao bloqueia: a decisao e evitar cobranca dupla, nao
// impedir compras por falta de dado.
async function conferirPendenciaNaLoja(ctx) {
  if (typeof ctx.acessoAntesDaCompra !== "function") return;
  let acesso = null;
  try {
    acesso = await ctx.acessoAntesDaCompra();
  } catch {
    acesso = null;
  }
  if (!contextoValido(ctx)) throw erroSessao();
  const bloqueio = bloqueioNovaAssinatura(acesso);
  if (bloqueio) {
    const erro = new CompraError(textoBloqueioNovaAssinatura(bloqueio).mensagem, "pendencia_loja", { motivo: bloqueio.motivo });
    erro.plataformaLoja = bloqueio.plataforma;
    throw erro;
  }
}

export async function comprar(ctx, plano) {
  if (operacao) {
    throw new CompraError("Já existe uma compra ou restauração em andamento.", "ocupado");
  }
  sequencia += 1;
  const op = { id: sequencia, tipo: "compra" };
  operacao = op;
  let minhaEspera = null;
  try {
    if (!contextoValido(ctx)) throw erroSessao();
    await conferirPendenciaNaLoja(ctx);
    const identidade = await obterIdentidade(ctx);
    await loja.conectar();
    if (!contextoValido(ctx)) throw erroSessao();
    if (!plano?.sku) {
      throw new CompraError("Não foi possível concluir a compra. Tente novamente.", "loja");
    }

    minhaEspera = criarEspera(ctx, plano.sku, identidade);
    espera = minhaEspera;
    minhaEspera.naLoja = true;
    let retorno;
    try {
      // A folha concorre com a espera: o observador pode concluir a compra
      // antes de o requestPurchase voltar, e um erro da loja ou o fim da
      // sessao encerram a compra sem esperar a folha fechar.
      const daFolha = loja.solicitarCompra(plano, identidade);
      daFolha.catch(() => {});
      const primeiro = await Promise.race([
        daFolha,
        minhaEspera.promessa.then((r) => ({ [DA_ESPERA]: r })),
      ]);
      if (primeiro && Object.prototype.hasOwnProperty.call(primeiro, DA_ESPERA)) {
        return paraTela(ctx, primeiro[DA_ESPERA]);
      }
      retorno = primeiro;
    } finally {
      minhaEspera.naLoja = false;
    }
    if (!contextoValido(ctx)) throw erroSessao();

    // Compra ja presente no retorno: mesmo processador (o observador recebe
    // a mesma transacao e cai na deduplicacao).
    const pronta = retorno.find((c) => minhaEspera.aceita(c));
    const r = pronta
      ? await processarCompra(ctx, pronta, { origem: "compra" })
      : await minhaEspera.aguardar(esperaEventoMs);
    return paraTela(ctx, r);
  } finally {
    minhaEspera?.cancelar();
    if (espera === minhaEspera) espera = null;
    if (operacao === op) operacao = null;
  }
}

// "Restaurar compras": sincroniza com a loja e processa TODAS as assinaturas
// do Lingueto que ela devolver para a conta do aparelho (ate um limite), pelo
// mesmo processador. Nao escolhe "a mais recente": quem decide qual registro
// da acesso e o backend. Devolve um resumo para a tela.
export async function restaurar(ctx) {
  if (operacao) {
    throw new CompraError("Já existe uma compra ou restauração em andamento.", "ocupado");
  }
  sequencia += 1;
  const op = { id: sequencia, tipo: "restauracao" };
  operacao = op;
  try {
    if (!contextoValido(ctx)) throw erroSessao();
    const daLoja = await loja.buscarComprasDaLoja({ sincronizar: true });
    if (!contextoValido(ctx)) throw erroSessao();

    const vistas = new Set();
    const compras = daLoja
      .filter((c) => !loja.compraPendente(c))
      .filter((c) => {
        const chave = loja.chaveDaTransacao(c);
        if (!chave || vistas.has(chave)) return false;
        vistas.add(chave);
        return true;
      })
      .slice(0, MAX_COMPRAS_RESTAURACAO);

    const resultados = [];
    for (const compra of compras) {
      if (!contextoValido(ctx)) throw erroSessao();
      // Pedido explicito da pessoa: revalida no backend mesmo o que foi recusado
      // ha pouco (revisao resolvida, testador autorizado, renovacao).
      resultados.push(
        await processarCompra(ctx, compra, { origem: "restauracao", consultarAcesso: false, revalidar: true }),
      );
    }

    const resumoRestauracao = {
      encontradas: compras.length,
      pendentes: daLoja.filter((c) => loja.compraPendente(c)).length,
      registradas: resultados.filter((r) => r.tipo === "registrada").length,
      outraConta: resultados.filter((r) => r.tipo === "outra_conta").length,
      recusas: resultados.filter((r) => r.tipo === "recusada").map((r) => r.erro),
      temporarias: resultados.filter((r) => r.tipo === "falha_temporaria").map((r) => r.erro),
      resumo: null,
      acessoConfirmado: false,
      acessoCompleto: false,
      erroAcesso: null,
    };
    if (!contextoValido(ctx) || resultados.some((r) => r.tipo === "sessao_encerrada")) throw erroSessao();

    // O acesso so muda se alguma compra foi registrada agora.
    if (resumoRestauracao.registradas > 0) {
      try {
        const marca = ctx.marcarConsultaAcesso?.() ?? null;
        const resumo = await buscarMinhaAssinatura({ sessao: ctx.sessao });
        if (!contextoValido(ctx)) throw erroSessao();
        ctx.aoAcesso?.(ctx, resumo, marca);
        resumoRestauracao.resumo = resumo;
        resumoRestauracao.acessoConfirmado = true;
        resumoRestauracao.acessoCompleto = resumo?.acesso_completo === true;
      } catch (erro) {
        if (erro instanceof CompraError) throw erro;
        resumoRestauracao.erroAcesso = erroDaApi(erro, "acesso");
        if (resumoRestauracao.erroAcesso.code === "sessao_encerrada") throw resumoRestauracao.erroAcesso;
      }
    }
    if (!contextoValido(ctx)) throw erroSessao();
    return resumoRestauracao;
  } finally {
    if (operacao === op) operacao = null;
  }
}

export function operacaoEmAndamento() {
  return operacao?.tipo ?? null;
}

// So para os testes automatizados.
export function __reiniciarComprasParaTestes({ esperaMs = ESPERA_EVENTO_MS, agora = () => Date.now() } = {}) {
  esperaEventoMs = esperaMs;
  relogio = agora;
  if (contextoAtivo) encerrarContextoCompras(contextoAtivo);
  contextoAtivo = null;
  operacao = null;
  espera = null;
}

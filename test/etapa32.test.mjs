// Etapa 3.2: revalidacao, cache limitado, sessao antes do finish, callback
// atrasado, acesso offline, ordem das consultas e textos do novo contrato.
// Tudo simulado (fetch e expo-iap falsos): nao e homologacao real.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CACHE_RECUSA_MS,
  CACHE_REGISTRADA_MS,
  MAX_CACHE_DESFECHOS,
  __reiniciarComprasParaTestes,
  comprar,
  encerrarContextoCompras,
  processarCompra,
  restaurar,
} from "../src/services/compras.js";
import {
  LIMITE_SEM_CONFIRMACAO_MS,
  TOLERANCIA_RELOGIO_MS,
  aplicarAcessoAoUsuario,
  criarAtualizadorAcesso,
  criarControleConsultas,
  descreverAcesso,
  marcarAcessoNaoVerificado,
  normalizarAcesso,
  sanitizarUsuarioSalvo,
  usuarioTemPremium,
} from "../src/services/acessoPremium.js";
import { mensagemCompraRegistrada, mensagemRestauracaoComAcesso, situacaoDaLoja } from "../src/services/mensagensCompra.js";
import * as api from "../src/services/api.js";
import {
  PLANO_IOS,
  UUID,
  adiado,
  aguardarAte,
  compraAndroid,
  compraIOS,
  erroHttp,
  logar,
  preparar,
  tick,
} from "./suporte/ambiente.mjs";

const FUTURO = "2099-01-01T00:00:00.000Z";
const T0 = Date.parse("2026-12-02T12:00:00Z");
const H = 60 * 60 * 1000;

// Relogio controlado para o cache de desfechos.
async function prepararComRelogio(plataforma) {
  const ambiente = await preparar({ plataforma });
  const relogio = { agora: T0 };
  __reiniciarComprasParaTestes({ agora: () => relogio.agora });
  return { ...ambiente, relogio };
}

const minhaComAcesso = (plataforma) => ({
  status: 200,
  body: {
    acesso_completo: true,
    origem_acesso: "loja",
    assinatura_loja: { plataforma, status: "ativa", id_produto_loja: "x", periodo_atual_fim: FUTURO, renovacao_automatica: true },
    acesso_concedido: null,
    assinatura: null,
  },
});

// ------------------------------------------------- revisao e revalidacao --

test("revisao resolvida pelo suporte na mesma sessao: recusa inicial, Restaurar libera sem logout", async () => {
  const { backend, loja } = await prepararComRelogio("ios");
  backend.validar = () => erroHttp(409, "titularidade_em_revisao", { protocolo: "4821" });
  const { ctx, segundoPlano } = await logar(1);
  const compra = compraIOS({ transactionId: "2000003201" });

  loja.emitir(compra);
  await aguardarAte(() => segundoPlano.length === 1);
  assert.equal(segundoPlano[0].r.tipo, "recusada");
  assert.equal(segundoPlano[0].r.erro.code, "titularidade_em_revisao");
  assert.equal(segundoPlano[0].r.erro.protocolo, "4821");
  assert.equal(loja.finalizadas.length, 0, "titularidade nao resolvida nunca e finalizada");

  // Reentrega imediata da loja: cache curto, sem novo POST e sem novo alerta.
  loja.emitir(compra);
  await tick(10);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1);

  // Suporte resolve; a pessoa toca em Restaurar na mesma sessao.
  backend.validar = () => ({ status: 201, body: { status: "ativa", confirmacao_loja: "nao_aplicavel" } });
  loja.disponiveis = [compra];
  const r = await restaurar(ctx);
  assert.equal(r.registradas, 1);
  assert.equal(r.recusas.length, 0);
  assert.equal(r.acessoCompleto, true);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 2);
  assert.equal(loja.finalizadas.length, 1, "finalizada so depois de registrada");
});

test("testador autorizado depois da recusa: Restaurar revalida e registra", async () => {
  const { backend, loja } = await prepararComRelogio("android");
  backend.validar = () => erroHttp(403, "compra_teste_nao_autorizada");
  const { ctx } = await logar(1);
  const compra = compraAndroid({ token: "TesteLic-1" });
  const r1 = await processarCompra(ctx, compra, { origem: "observador" });
  assert.equal(r1.tipo, "recusada");
  assert.equal(r1.erro.code, "teste_nao_autorizado");

  backend.validar = () => ({ status: 201, body: { status: "ativa", confirmacao_loja: "confirmada" } });
  loja.disponiveis = [compra];
  const r = await restaurar(ctx);
  assert.equal(r.registradas, 1);
  assert.equal(r.recusas.length, 0);
  assert.equal(loja.finalizadas.length, 0, "Android: o app nunca finaliza");
});

test("recusa nao e reutilizada indefinidamente: expira e o mesmo purchaseToken e revalidado", async () => {
  const { backend, relogio } = await prepararComRelogio("android");
  backend.validar = () => erroHttp(409, "titularidade_em_revisao", { protocolo: "77" });
  const { ctx } = await logar(1);
  const compra = compraAndroid({ token: "Mesmo-Token" });
  await processarCompra(ctx, compra);
  await processarCompra(ctx, compra);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1, "dentro da validade: cache");

  relogio.agora += CACHE_RECUSA_MS + 1;
  backend.validar = () => ({ status: 201, body: { status: "ativa", confirmacao_loja: "confirmada" } });
  const r = await processarCompra(ctx, compra);
  assert.equal(r.tipo, "registrada");
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 2);
});

test("registrada tambem expira: renovacao/cancelamento do mesmo token voltam a ser validados", async () => {
  const { backend, relogio } = await prepararComRelogio("android");
  const { ctx } = await logar(1);
  const compra = compraAndroid({ token: "Renova-1" });
  await processarCompra(ctx, compra);
  await processarCompra(ctx, compra);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1);
  relogio.agora += CACHE_REGISTRADA_MS + 1;
  await processarCompra(ctx, compra);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 2);
});

test("deduplicacao concorrente continua valendo depois que o cache expira (e na revalidacao)", async () => {
  const { backend, relogio } = await prepararComRelogio("android");
  const { ctx } = await logar(1);
  const compra = compraAndroid({ token: "Concorrente-1" });
  await processarCompra(ctx, compra);
  relogio.agora += CACHE_REGISTRADA_MS + 1;

  const validar = adiado();
  backend.validar = () => validar.promise;
  const a = processarCompra(ctx, compra, { origem: "observador" });
  const b = processarCompra(ctx, compra, { origem: "reconciliacao" });
  const c = processarCompra(ctx, compra, { origem: "restauracao", revalidar: true });
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 2);
  await tick(10);
  validar.resolve({ status: 201, body: { status: "ativa", confirmacao_loja: "confirmada" } });
  const [ra, rb, rc] = await Promise.all([a, b, c]);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 2, "um POST antes da expiracao, um depois");
  assert.equal(ra, rb);
  assert.equal(rb, rc);
});

test("cache de desfechos e limitado", async () => {
  const { backend } = await prepararComRelogio("android");
  const { ctx } = await logar(1);
  for (let i = 0; i < MAX_CACHE_DESFECHOS + 15; i++) {
    await processarCompra(ctx, compraAndroid({ token: `Lim-${i}` }), { consultarAcesso: false });
  }
  assert.ok(ctx.concluidas.size <= MAX_CACHE_DESFECHOS);
  // O mais antigo saiu: volta a ser validado.
  const antes = backend.chamadasPara("/assinaturas/validar-compra").length;
  await processarCompra(ctx, compraAndroid({ token: "Lim-0" }), { consultarAcesso: false });
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, antes + 1);
});

// ------------------------------------------------- sessao antes do finish --

test("sessao encerrada durante o POST: iOS nao finaliza e o resultado nao vai para a tela", async () => {
  const { backend, loja } = await prepararComRelogio("ios");
  const validar = adiado();
  backend.validar = () => validar.promise;
  const { ctx, acessos } = await logar(1);
  const p = processarCompra(ctx, compraIOS({ transactionId: "2000003210" }));
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);
  encerrarContextoCompras(ctx);
  validar.resolve({ status: 201, body: { status: "ativa", confirmacao_loja: "nao_aplicavel" } });
  const r = await p;
  assert.equal(r.tipo, "sessao_encerrada");
  assert.equal(loja.finalizadas.length, 0, "finishTransaction nao e chamado depois do fim do contexto");
  assert.equal(acessos.length, 0);
  assert.equal(ctx.concluidas.size, 0);
});

test("troca de conta durante o POST: nao finaliza na conta nova", async () => {
  const { backend, loja } = await prepararComRelogio("ios");
  const validar = adiado();
  backend.validar = () => validar.promise;
  const { ctx } = await logar(1);
  const p = processarCompra(ctx, compraIOS({ transactionId: "2000003211" }));
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);
  await logar(2); // nova sessao e novo contexto ativo
  validar.resolve({ status: 201, body: { status: "ativa", confirmacao_loja: "nao_aplicavel" } });
  const r = await p;
  assert.equal(r.tipo, "sessao_encerrada");
  assert.equal(loja.finalizadas.length, 0);
});

test("sessao encerrada durante a consulta de acesso: resumo descartado, nada entregue", async () => {
  const { backend } = await prepararComRelogio("android");
  const minha = adiado();
  backend.minha = () => minha.promise;
  const { ctx, acessos } = await logar(1);
  const p = processarCompra(ctx, compraAndroid({ token: "Minha-Lenta" }));
  await aguardarAte(() => backend.chamadasPara("/assinaturas/minha").length === 1);
  await api.encerrarSessao();
  minha.resolve(minhaComAcesso("android"));
  const r = await p;
  assert.equal(r.tipo, "sessao_encerrada");
  assert.equal(acessos.length, 0);
});

test("compra iniciada pela pessoa: logout antes da resposta nao entrega resultado a tela", async () => {
  const { backend, loja } = await prepararComRelogio("ios");
  const validar = adiado();
  backend.validar = () => validar.promise;
  loja.responderPedido = () => [compraIOS({ transactionId: "2000003212" })];
  const { ctx } = await logar(1);
  const compra = comprar(ctx, PLANO_IOS);
  compra.catch(() => {});
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);
  encerrarContextoCompras(ctx);
  validar.resolve({ status: 201, body: { status: "ativa", confirmacao_loja: "nao_aplicavel" } });
  await assert.rejects(compra, (e) => e.code === "sessao_encerrada");
  assert.equal(loja.finalizadas.length, 0);
});

// ------------------------------------------------------ callback atrasado --

test("erro atrasado da loja que informa OUTRO produto nao encerra a compra aberta", async () => {
  const { loja } = await prepararComRelogio("ios");
  const folha = adiado();
  loja.responderPedido = () => folha.promise;
  const { ctx } = await logar(1);
  const compra = comprar(ctx, PLANO_IOS);
  await aguardarAte(() => loja.pedidos.length === 1);
  loja.emitirErro({ code: "sku-not-found", message: "anterior", productId: "com.shironora.lingueto.mensal" });
  await tick(10);
  loja.emitir(compraIOS({ transactionId: "2000003220" }));
  const r = await compra;
  assert.equal(r.tipo, "registrada");
  folha.resolve([]);
});

test("erro da loja do MESMO produto encerra a compra aberta", async () => {
  const { loja } = await prepararComRelogio("ios");
  const folha = adiado();
  loja.responderPedido = () => folha.promise;
  const { ctx } = await logar(1);
  const compra = comprar(ctx, PLANO_IOS);
  await aguardarAte(() => loja.pedidos.length === 1);
  loja.emitirErro({ code: "service-error", message: "falhou", productId: PLANO_IOS.sku });
  await assert.rejects(compra);
  folha.resolve([]);
});

test("callback atrasado de um contexto encerrado nao envia nada ao backend", async () => {
  const { backend, loja } = await prepararComRelogio("ios");
  const { ctx } = await logar(1);
  const ouvinteAntigo = [...loja.ouvintesCompra][0];
  encerrarContextoCompras(ctx);
  ouvinteAntigo(compraIOS({ transactionId: "2000003221" }));
  await tick(10);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
  assert.equal(loja.finalizadas.length, 0);
});

// ------------------------------------------------------- acesso offline --

const resumoEmpresa = { acesso_completo: true, origem_acesso: "empresa_ou_permissao", assinatura_loja: null, acesso_concedido: null, assinatura: null };

test("Premium local expirado: fonte sem data de fim nao vale para sempre offline", () => {
  const usuario = aplicarAcessoAoUsuario({ id: 5 }, 5, normalizarAcesso(resumoEmpresa, 5, T0));
  assert.equal(usuarioTemPremium(usuario, T0 + 1 * H), true);
  assert.equal(usuarioTemPremium(usuario, T0 + LIMITE_SEM_CONFIRMACAO_MS + 1), false);
  const falhou = marcarAcessoNaoVerificado(usuario, 5, T0 + LIMITE_SEM_CONFIRMACAO_MS + 1);
  assert.equal(usuarioTemPremium(falhou, T0 + LIMITE_SEM_CONFIRMACAO_MS + 1), false);
  assert.equal(falhou.plano, "gratuito", "plano refletido do acesso, nao o contrario");
  assert.equal(descreverAcesso(falhou.acesso, T0 + LIMITE_SEM_CONFIRMACAO_MS + 1).acao, "verificar");
});

test("Premium local: acesso manual sem fim e backend antigo (sem origem) tambem tem limite", () => {
  const manual = normalizarAcesso({ acesso_completo: true, origem_acesso: "concedido", acesso_concedido: { plataforma: "corporativo", status: "ativa", id_produto_loja: "demo_manual", periodo_atual_fim: null } }, 6, T0);
  const antigo = normalizarAcesso({ acesso_completo: true }, 6, T0);
  for (const acesso of [manual, antigo]) {
    const u = { id: 6, acesso };
    assert.equal(usuarioTemPremium(u, T0 + H), true);
    assert.equal(usuarioTemPremium(u, T0 + LIMITE_SEM_CONFIRMACAO_MS + 1), false);
  }
});

test("Premium local: assinatura de loja vale ate o menor entre o fim e o limite offline", () => {
  const curta = normalizarAcesso({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: { plataforma: "ios", status: "ativa", periodo_atual_fim: new Date(T0 + 2 * H).toISOString() } }, 7, T0);
  assert.equal(usuarioTemPremium({ id: 7, acesso: curta }, T0 + H), true);
  assert.equal(usuarioTemPremium({ id: 7, acesso: curta }, T0 + 3 * H), false);
  const longa = normalizarAcesso({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: { plataforma: "ios", status: "ativa", periodo_atual_fim: FUTURO } }, 7, T0);
  assert.equal(usuarioTemPremium({ id: 7, acesso: longa }, T0 + LIMITE_SEM_CONFIRMACAO_MS + 1), false);
});

test("relogio do aparelho voltou para antes da confirmacao: estado salvo nao vale", () => {
  const acesso = normalizarAcesso(resumoEmpresa, 8, T0);
  assert.equal(usuarioTemPremium({ id: 8, acesso }, T0 - TOLERANCIA_RELOGIO_MS / 2), true, "folga pequena tolerada");
  assert.equal(usuarioTemPremium({ id: 8, acesso }, T0 - TOLERANCIA_RELOGIO_MS - 1), false);
});

test("user.plano sozinho nunca libera Premium (cache antigo, sem acesso, ou acesso sem dono)", () => {
  assert.equal(usuarioTemPremium({ id: 9, plano: "base" }), false);
  assert.equal(usuarioTemPremium({ id: 9, plano: "base", acesso: { ...normalizarAcesso(resumoEmpresa, 10, Date.now()) } }), false);
  const semData = { id: 9, plano: "base", acesso: { usuarioId: "9", acessoCompleto: true, verificacao: "ok" } };
  assert.equal(usuarioTemPremium(semData), false, "estado salvo sem confirmadoEm nao vale");
  assert.equal(sanitizarUsuarioSalvo(semData).plano, "gratuito");
});

// ------------------------------------------------ ordem das consultas --

test("respostas concorrentes do /minha: a mais antiga que chega depois nao sobrescreve a mais nova", () => {
  const controle = criarControleConsultas();
  const antiga = controle.iniciar();
  const nova = controle.iniciar();
  assert.equal(controle.aceitarSucesso(1, nova), true);
  assert.equal(controle.aceitarSucesso(1, antiga), false);
  assert.equal(controle.aceitarFalha(1, antiga), false, "falha antiga nao marca 'nao verificado' por cima de dado novo");
  const depois = controle.iniciar();
  assert.equal(controle.aceitarFalha(1, depois), true);
  // Contas independentes.
  assert.equal(controle.aceitarSucesso(2, antiga), true);
});

test("atualizador + compra concorrentes: ordem tirada antes do GET decide quem vale", async () => {
  const controle = criarControleConsultas();
  const aplicados = [];
  const aplicar = (id, resumo, ordem) => {
    if (controle.aceitarSucesso(id, ordem)) aplicados.push(resumo.marca);
  };
  const lenta = adiado();
  const atualizador = criarAtualizadorAcesso({
    buscar: () => lenta.promise,
    aplicar: (_s, resumo, ordem) => aplicar(1, resumo, ordem),
    falhar: () => {},
    sessaoValida: () => true,
    controle,
  });
  const p = atualizador.atualizar({ usuarioId: "1" }, { forcar: true });
  await tick(1);
  // Uma compra consulta depois e responde antes.
  const ordemCompra = controle.iniciar();
  aplicar(1, { marca: "compra" }, ordemCompra);
  lenta.resolve({ marca: "abertura" });
  await p;
  assert.deepEqual(aplicados, ["compra"]);
});

test("processador passa a marca da consulta para aoAcesso", async () => {
  const { backend } = await prepararComRelogio("android");
  const sessao = await api.iniciarSessao({ access_token: "at-1", refresh_token: "rt-1" });
  api.vincularUsuarioSessao(1);
  const { criarContextoCompras, ativarContextoCompras } = await import("../src/services/compras.js");
  const recebidos = [];
  let n = 100;
  const ctx = criarContextoCompras({
    usuarioId: 1,
    aoAcesso: (_c, resumo, marca) => recebidos.push(marca),
    marcarConsultaAcesso: () => ++n,
  });
  ativarContextoCompras(ctx);
  await tick(5);
  await processarCompra(ctx, compraAndroid({ token: "Marca-1" }));
  assert.ok(sessao);
  assert.deepEqual(recebidos, [101]);
  assert.equal(backend.chamadasPara("/assinaturas/minha").length, 1);
});

// --------------------------------------------- novo contrato no Perfil --

const itemLoja = (extra = {}) => ({
  plataforma: "android",
  status: "ativa",
  id_produto_loja: "premium",
  periodo_atual_fim: FUTURO,
  renovacao_automatica: true,
  concede_acesso: true,
  ambiente: "producao",
  tipo_compra: "comercial",
  precisa_acao: false,
  acao: null,
  confirmacao_loja: "confirmada",
  ...extra,
});
const manual = { plataforma: "corporativo", status: "ativa", id_produto_loja: "demo_manual", periodo_atual_fim: null, renovacao_automatica: false };
const descrever = (resumo) => descreverAcesso(normalizarAcesso(resumo, 1, Date.now()));

test("acesso manual + assinatura comercial: o Perfil mostra a assinatura e permite gerenciar", () => {
  const d = descrever({
    acesso_completo: true, origem_acesso: "concedido", assinatura_loja: null, acesso_concedido: manual, assinatura: null,
    assinaturas_loja: [itemLoja({ concede_acesso: false, status: "pagamento_pendente", precisa_acao: true, acao: "regularizar_pagamento" })],
  });
  assert.equal(d.estado, "demo_manual");
  assert.doesNotMatch(d.descricao, /Não há cobrança/);
  assert.equal(d.assinaturasLoja.length, 1);
  const [a] = d.assinaturasLoja;
  assert.equal(a.acao, "gerenciar");
  assert.equal(a.plataformaLoja, "android");
  assert.equal(a.precisaAcao, true);
  assert.match(a.titulo, /Assinatura comercial/);
  assert.match(a.descricao, /Pagamento pendente/);
});

test("manual + loja ativa: origem loja no cartao principal, sem repetir a mesma assinatura na lista", () => {
  const d = descrever({
    acesso_completo: true, origem_acesso: "loja",
    assinatura_loja: { plataforma: "android", status: "ativa", id_produto_loja: "premium", periodo_atual_fim: FUTURO, renovacao_automatica: true },
    acesso_concedido: manual, assinatura: null,
    assinaturas_loja: [itemLoja()],
  });
  assert.equal(d.estado, "loja_ativa");
  assert.equal(d.acao, "gerenciar");
  assert.equal(d.assinaturasLoja.length, 0);
});

test("nenhuma descricao de acesso concedido afirma que nao ha cobranca", () => {
  const casos = [
    { acesso_completo: true, origem_acesso: "concedido", acesso_concedido: manual },
    { acesso_completo: true, origem_acesso: "concedido", acesso_concedido: { ...manual, id_produto_loja: "contrato" } },
    { acesso_completo: true, origem_acesso: "empresa_ou_permissao" },
    { acesso_completo: true, origem_acesso: "empresa_ou_permissao", assinaturas_loja: [] },
  ];
  for (const resumo of casos) {
    const d = descrever(resumo);
    assert.doesNotMatch(`${d.titulo} ${d.descricao}`, /Não há cobrança|sem cobrança/i);
  }
  assert.match(descrever(casos[3]).descricao, /Nenhuma assinatura de loja está vinculada/);
  assert.match(descrever(casos[2]).descricao, /continua sendo cobrada/);
});

test("assinatura pendente que precisa de acao, sem acesso: nao oferece nova assinatura por cima", () => {
  const d = descrever({
    acesso_completo: false, origem_acesso: "nenhum", assinatura_loja: null, acesso_concedido: null,
    assinatura: { plataforma: "ios", status: "pagamento_pendente" },
    assinaturas_loja: [itemLoja({ plataforma: "ios", concede_acesso: false, status: "pagamento_pendente", precisa_acao: true, acao: "regularizar_pagamento", confirmacao_loja: null })],
  });
  assert.equal(d.estado, "gratuito");
  assert.equal(d.acao, null);
  assert.equal(d.assinaturasLoja[0].plataformaLoja, "ios");
  assert.equal(d.assinaturasLoja[0].precisaAcao, true);
});

test("ambiente: teste, producao e desconhecido; valor fora do contrato nunca vira comercial", () => {
  const d = descrever({
    acesso_completo: false, origem_acesso: "nenhum",
    assinaturas_loja: [
      itemLoja({ tipo_compra: "teste", ambiente: "teste_licenca", concede_acesso: false }),
      itemLoja({ tipo_compra: "desconhecido", ambiente: "desconhecido", concede_acesso: false }),
      itemLoja({ tipo_compra: "qualquer", ambiente: "producao_x", concede_acesso: false }),
      itemLoja({ plataforma: "web" }),
    ],
  });
  assert.equal(d.assinaturasLoja.length, 3, "plataforma invalida descartada");
  assert.deepEqual(d.assinaturasLoja.map((a) => a.tipoCompra), ["teste", "desconhecido", "desconhecido"]);
  assert.match(d.assinaturasLoja[0].descricao, /Compra de teste/);
  assert.match(d.assinaturasLoja[1].aviso, /não foi confirmado/);
  const acesso = normalizarAcesso({ assinaturas_loja: [itemLoja({ ambiente: "producao" })] }, 1);
  assert.equal(acesso.assinaturasLoja[0].ambiente, "producao");
  assert.equal(acesso.assinaturasLoja[0].tipoCompra, "comercial");
});

test("confirmacao Android pendente aparece como aviso, sem prometer", () => {
  const d = descrever({ acesso_completo: false, origem_acesso: "nenhum", assinaturas_loja: [itemLoja({ confirmacao_loja: "falhou", concede_acesso: false })] });
  assert.match(d.assinaturasLoja[0].aviso, /ainda não foi concluída/);
});

test("backend antigo (sem assinaturas_loja): lista vazia, comportamento anterior", () => {
  const acesso = normalizarAcesso({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: { plataforma: "ios", status: "ativa", periodo_atual_fim: FUTURO, renovacao_automatica: true } }, 1);
  assert.equal(acesso.assinaturasLoja, null);
  assert.deepEqual(descreverAcesso(acesso).assinaturasLoja, []);
});

// ------------------------------------------- mensagens depois da compra --

const registrada = (extra = {}) => ({ tipo: "registrada", confirmacao: "confirmada", finalizacao: "backend", acessoConfirmado: true, acessoCompleto: true, ...extra });

test("compra sem acesso da loja, mas com acesso corporativo: nao diz que a assinatura esta ativa", () => {
  const resumo = { acesso_completo: true, origem_acesso: "concedido", assinatura_loja: null, acesso_concedido: manual, assinaturas_loja: [itemLoja({ concede_acesso: false })] };
  const m = mensagemCompraRegistrada(registrada({ resumo }), "android");
  assert.notEqual(m.titulo, "Assinatura ativa");
  assert.match(m.mensagem, /já tem acesso Premium por um acesso liberado/);
  assert.match(m.mensagem, /ainda não a informou como ativa/);
  const rr = mensagemRestauracaoComAcesso({ resumo }, "android");
  assert.match(rr.mensagem, /nenhuma assinatura desta loja está ativa/);
});

test("compra com loja ativa: assinatura ativa e fecha o paywall", () => {
  const resumo = { acesso_completo: true, origem_acesso: "loja", assinatura_loja: { plataforma: "ios" }, assinaturas_loja: [itemLoja({ plataforma: "ios", confirmacao_loja: null })] };
  const m = mensagemCompraRegistrada(registrada({ resumo, confirmacao: "nao_aplicavel", finalizacao: "finalizada" }), "ios");
  assert.equal(m.titulo, "Assinatura ativa");
  assert.equal(m.fechar, true);
});

test("Android com confirmacao incompativel: dito explicitamente, sem fechar nem prometer", () => {
  for (const r of [registrada({ confirmacao: null, finalizacao: "incompativel" }), registrada({ confirmacao: "nao_aplicavel", finalizacao: "incompativel" })]) {
    const m = mensagemCompraRegistrada(r, "android");
    assert.equal(m.titulo, "Compra sem confirmação");
    assert.equal(m.fechar, false);
    assert.match(m.mensagem, /reembolsar/);
  }
});

test("pagamento pendente nunca aparece como compra concluida", () => {
  const m1 = mensagemCompraRegistrada(registrada({ confirmacao: "pendente", acessoCompleto: false }), "android");
  assert.equal(m1.titulo, "Pagamento pendente");
  const resumo = { acesso_completo: false, origem_acesso: "nenhum", assinaturas_loja: [itemLoja({ plataforma: "ios", status: "pagamento_pendente", concede_acesso: false, precisa_acao: true })] };
  const m2 = mensagemCompraRegistrada(registrada({ resumo, confirmacao: "nao_aplicavel", finalizacao: "finalizada", acessoCompleto: false }), "ios");
  assert.equal(m2.titulo, "Pagamento pendente");
  assert.equal(m2.fechar, false);
});

test("backend antigo: acesso confirmado sem origem nao afirma assinatura ativa", () => {
  assert.equal(situacaoDaLoja({ acesso_completo: true }, "ios"), "desconhecida");
  const m = mensagemCompraRegistrada(registrada({ resumo: { acesso_completo: true }, confirmacao: "nao_aplicavel" }), "ios");
  assert.equal(m.titulo, "Premium liberado");
});

test("identidade de outra conta continua bloqueada localmente (sem POST)", async () => {
  const { backend } = await prepararComRelogio("android");
  const { ctx } = await logar(1);
  const r = await processarCompra(ctx, compraAndroid({ token: "De-Outra", conta: UUID[2] }), { revalidar: true });
  assert.equal(r.tipo, "outra_conta");
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
});

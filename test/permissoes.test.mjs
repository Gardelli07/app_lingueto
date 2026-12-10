import { test } from "node:test";
import assert from "node:assert/strict";
import {
  acessoVigente,
  aplicarAcessoAoUsuario,
  criarAtualizadorAcesso,
  descreverAcesso,
  marcarAcessoNaoVerificado,
  normalizarAcesso,
  sanitizarUsuarioSalvo,
  usuarioTemPremium,
} from "../src/services/acessoPremium.js";
import { comprar, processarCompra } from "../src/services/compras.js";
import { PLANO_IOS, compraIOS, erroHttp, logar, preparar } from "./suporte/ambiente.mjs";

const FUTURO = "2099-01-01T00:00:00.000Z";
const PASSADO = "2020-01-01T00:00:00.000Z";

const loja = (extra = {}) => ({
  plataforma: "android",
  status: "ativa",
  id_produto_loja: "premium",
  periodo_atual_fim: FUTURO,
  renovacao_automatica: true,
  ...extra,
});

const corporativo = (idProduto, fim = FUTURO) => ({
  plataforma: "corporativo",
  status: "ativa",
  id_produto_loja: idProduto,
  periodo_atual_fim: fim,
  renovacao_automatica: false,
});

const descrever = (resumo) => descreverAcesso(normalizarAcesso(resumo, 4));

test("Premium de loja: gerenciar na loja onde assinou", () => {
  const d = descrever({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: loja() });
  assert.equal(d.estado, "loja_ativa");
  assert.equal(d.acao, "gerenciar");
  assert.equal(d.plataformaLoja, "android");
});

test("assinatura cancelada ainda vigente", () => {
  const d = descrever({
    acesso_completo: true,
    origem_acesso: "loja",
    assinatura_loja: loja({ status: "cancelada", renovacao_automatica: false }),
  });
  assert.equal(d.estado, "cancelada_vigente");
  assert.match(d.titulo, /Premium até/);
  assert.equal(d.acao, "gerenciar");
});

test("renovacao desligada com status ativa tambem e cancelada-vigente", () => {
  const d = descrever({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: loja({ renovacao_automatica: false }) });
  assert.equal(d.estado, "cancelada_vigente");
});

test("pagamento pendente com acesso (periodo de carencia)", () => {
  const d = descrever({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: loja({ status: "pagamento_pendente" }) });
  assert.equal(d.estado, "pagamento_pendente");
  assert.equal(d.acao, "gerenciar");
});

test("assinatura expirada: gratuito, com historico, sem gerenciar", () => {
  const d = descrever({
    acesso_completo: false,
    origem_acesso: "nenhum",
    assinatura_loja: null,
    assinatura: loja({ status: "expirada", periodo_atual_fim: PASSADO }),
  });
  assert.equal(d.estado, "expirada");
  assert.equal(d.acao, "assinar");
  assert.equal(d.plataformaLoja, null);
});

test("demo_manual nao aparece como compra Android/iOS (caso do usuario 4)", () => {
  const d = descrever({
    acesso_completo: true,
    origem_acesso: "concedido",
    assinatura_loja: null,
    acesso_concedido: corporativo("demo_manual"),
    // Registro legado mais recente de loja: nao pode decidir nada.
    assinatura: loja({ status: "cancelada" }),
  });
  assert.equal(d.estado, "demo_manual");
  assert.equal(d.acao, null);
  assert.equal(d.plataformaLoja, null);
  assert.doesNotMatch(`${d.titulo} ${d.descricao}`, /Google Play|App Store/);
});

test("acesso corporativo: sem gerenciar", () => {
  const d = descrever({ acesso_completo: true, origem_acesso: "concedido", acesso_concedido: corporativo("contrato_x") });
  assert.equal(d.estado, "corporativo");
  assert.equal(d.acao, null);
});

test("empresa ou permissao direta: sem gerenciar", () => {
  const d = descrever({ acesso_completo: true, origem_acesso: "empresa_ou_permissao" });
  assert.equal(d.estado, "empresa_ou_permissao");
  assert.equal(d.acao, null);
});

test("gratuito", () => {
  const d = descrever({ acesso_completo: false, origem_acesso: "nenhum" });
  assert.equal(d.estado, "gratuito");
  assert.equal(d.acao, "assinar");
});

test("estado desconhecido: sem dado confirmado", () => {
  assert.equal(descreverAcesso(undefined).estado, "desconhecido");
  const falhou = marcarAcessoNaoVerificado({ id: 7 }, 7);
  const d = descreverAcesso(falhou.acesso);
  assert.equal(d.estado, "desconhecido");
  assert.equal(d.acao, "verificar");
  assert.equal(usuarioTemPremium(falhou), false);
});

test("backend sem origem_acesso: Premium generico, sem gerenciar pela loja do registro legado", () => {
  const d = descrever({ acesso_completo: true, assinatura: loja() });
  assert.equal(d.estado, "premium");
  assert.equal(d.acao, null);
});

test("falha transitoria nao revoga acesso conhecido e marca nao verificado", () => {
  const usuario = aplicarAcessoAoUsuario(
    { id: 4 },
    4,
    normalizarAcesso({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: loja() }, 4),
  );
  const depois = marcarAcessoNaoVerificado(usuario, 4);
  assert.equal(usuarioTemPremium(depois), true);
  assert.equal(depois.acesso.verificacao, "falhou");
  assert.match(descreverAcesso(depois.acesso).aviso, /último estado confirmado/);
});

test("offline: acesso confirmado vale ate o fim conhecido da fonte", () => {
  // Etapa 3.2: o estado tambem tem limite desde a confirmacao; aqui a
  // confirmacao e recente para isolar o fim conhecido da fonte.
  const acesso = normalizarAcesso({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: loja({ periodo_atual_fim: "2030-01-01T00:00:00Z" }) }, 4, Date.parse("2029-12-30T00:00:00Z"));
  assert.equal(acessoVigente(acesso, Date.parse("2029-12-31T00:00:00Z")), true);
  assert.equal(acessoVigente(acesso, Date.parse("2030-01-02T00:00:00Z")), false);
  assert.equal(descreverAcesso(acesso, Date.parse("2030-01-02T00:00:00Z")).acao, "verificar");
});

test("cache de outra conta e descartado ao abrir o app", () => {
  const salvo = {
    id: 2,
    plano: "base",
    acesso: normalizarAcesso({ acesso_completo: true, origem_acesso: "loja", assinatura_loja: loja() }, 1),
  };
  const limpo = sanitizarUsuarioSalvo(salvo);
  assert.equal(limpo.acesso, undefined);
  assert.equal(usuarioTemPremium(limpo), false);
});

test("plano salvo sem dono (versao anterior do app) nao vira Premium", () => {
  const limpo = sanitizarUsuarioSalvo({ id: 3, plano: "base", loja_assinatura: "android" });
  assert.equal(usuarioTemPremium(limpo), false);
  assert.equal(limpo.loja_assinatura, undefined);
});

test("cache da propria conta e mantido", () => {
  const acesso = normalizarAcesso({ acesso_completo: true, origem_acesso: "empresa_ou_permissao" }, 5);
  const limpo = sanitizarUsuarioSalvo({ id: 5, plano: "base", acesso });
  assert.equal(usuarioTemPremium(limpo), true);
});

test("201 com status ativa nao concede Premium: so acesso_completo do /minha", async () => {
  const { backend } = await preparar({ plataforma: "ios" });
  backend.validar = () => ({ status: 201, body: { status: "ativa", confirmacao_loja: "nao_aplicavel" } });
  backend.minha = () => ({ status: 200, body: { acesso_completo: false, origem_acesso: "nenhum" } });
  const { ctx } = await logar(1);
  const r = await processarCompra(ctx, compraIOS());
  assert.equal(r.tipo, "registrada");
  assert.equal(r.acessoCompleto, false);
});

test("falha no /minha depois de validar: compra registrada, acesso nao confirmado", async () => {
  const { backend, loja: lojaFalsa } = await preparar({ plataforma: "ios" });
  backend.minha = () => erroHttp(503);
  lojaFalsa.responderPedido = () => [compraIOS()];
  const { ctx, acessos } = await logar(1);
  const r = await comprar(ctx, PLANO_IOS);
  assert.equal(r.tipo, "registrada");
  assert.equal(r.acessoConfirmado, false);
  assert.equal(r.acessoCompleto, false);
  assert.equal(acessos.length, 0, "nenhum acesso aplicado sem o /minha");
  assert.equal(lojaFalsa.finalizadas.length, 1, "a compra registrada e finalizada mesmo assim (iOS)");
});

test("atualizacao do acesso ao voltar ao app respeita intervalo minimo, exceto forcada", async () => {
  let agora = 0;
  const buscas = [];
  const sessao = {};
  const atualizador = criarAtualizadorAcesso({
    buscar: async () => {
      buscas.push(agora);
      return { acesso_completo: true };
    },
    aplicar: () => {},
    falhar: () => {},
    sessaoValida: (s) => s === sessao,
    intervaloMinimoMs: 60_000,
    agora: () => agora,
  });
  await atualizador.atualizar(sessao, { forcar: true }); // login
  agora = 10_000;
  await atualizador.atualizar(sessao); // volta ao app logo depois: nao busca
  agora = 20_000;
  await atualizador.atualizar(sessao, { forcar: true }); // volta da loja: busca
  agora = 90_000;
  await atualizador.atualizar(sessao); // volta depois do intervalo: busca
  assert.deepEqual(buscas, [0, 20_000, 90_000]);
});

test("atualizacoes simultaneas da mesma sessao viram uma so", async () => {
  let buscas = 0;
  const sessao = {};
  const atualizador = criarAtualizadorAcesso({
    buscar: async () => {
      buscas += 1;
      await new Promise((r) => setTimeout(r, 10));
      return {};
    },
    aplicar: () => {},
    falhar: () => {},
    sessaoValida: () => true,
  });
  await Promise.all([atualizador.atualizar(sessao, { forcar: true }), atualizador.atualizar(sessao, { forcar: true })]);
  assert.equal(buscas, 1);
});

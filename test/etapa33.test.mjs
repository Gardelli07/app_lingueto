// Etapa 3.3: pagamento pendente regularizavel na loja bloqueia compra NOVA de
// forma coerente (Perfil, paywall e comprar), sem bloquear gerenciar,
// restaurar nem para sempre. Tudo simulado (fetch e expo-iap falsos).
import { test } from "node:test";
import assert from "node:assert/strict";
import * as api from "../src/services/api.js";
import * as compras from "../src/services/compras.js";
import {
  LIMITE_SEM_CONFIRMACAO_MS,
  bloqueioNovaAssinatura,
  descreverAcesso,
  normalizarAcesso,
  textoBloqueioNovaAssinatura,
} from "../src/services/acessoPremium.js";
import { tituloDoErro } from "../src/services/errosCompra.js";
import { PLANO_IOS, compraIOS, preparar, tick } from "./suporte/ambiente.mjs";

const item = (x = {}) => ({
  plataforma: "android",
  status: "pagamento_pendente",
  id_produto_loja: "premium",
  periodo_atual_fim: null,
  renovacao_automatica: true,
  concede_acesso: false,
  ambiente: "producao",
  tipo_compra: "comercial",
  precisa_acao: true,
  acao: "regularizar_pagamento",
  confirmacao_loja: "nao_aplicavel",
  ...x,
});
const resumo = (lista, extra = {}) => ({
  acesso_completo: false,
  origem_acesso: "nenhum",
  assinatura_loja: null,
  acesso_concedido: null,
  assinatura: null,
  assinaturas_loja: lista,
  ...extra,
});
const acessoCom = (lista, extra) => normalizarAcesso(resumo(lista, extra), 1);

// Login com o gancho que o AuthContext passa (acessoAntesDaCompra).
async function logarCom(id, acessoAntesDaCompra) {
  await api.iniciarSessao({ access_token: `at-${id}`, refresh_token: `rt-${id}` });
  api.vincularUsuarioSessao(id);
  const ctx = compras.criarContextoCompras({ usuarioId: id, aoAcesso: () => {}, acessoAntesDaCompra });
  compras.ativarContextoCompras(ctx, { temAcesso: () => false });
  await tick(5);
  return ctx;
}

test("decisao mantida: limite offline continua 72h", () => {
  assert.equal(LIMITE_SEM_CONFIRMACAO_MS, 72 * 60 * 60 * 1000);
});

test("bloqueioNovaAssinatura: so pagamento pendente bloqueia; qualquer loja; backend antigo pelo registro legado", () => {
  assert.deepEqual(bloqueioNovaAssinatura(acessoCom([item()])), { motivo: "pagamento_pendente", plataforma: "android" });
  assert.deepEqual(bloqueioNovaAssinatura(acessoCom([item({ plataforma: "ios" })])), { motivo: "pagamento_pendente", plataforma: "ios" });
  // Dado incompleto (verificar_assinatura) nao e algo que a pessoa regulariza: nao bloqueia.
  assert.equal(bloqueioNovaAssinatura(acessoCom([item({ status: "ativa", acao: "verificar_assinatura" })])), null);
  assert.equal(bloqueioNovaAssinatura(acessoCom([item({ status: "cancelada", acao: null, precisa_acao: false, periodo_atual_fim: "2099-01-01T00:00:00Z" })])), null);
  assert.equal(bloqueioNovaAssinatura(acessoCom([])), null, "pendencia resolvida: libera");
  // Backend anterior a 3.2: sem lista; o registro legado decide.
  const legado = normalizarAcesso({ acesso_completo: false, assinatura: { plataforma: "android", status: "pagamento_pendente" } }, 1);
  assert.deepEqual(bloqueioNovaAssinatura(legado), { motivo: "pagamento_pendente", plataforma: "android" });
  assert.equal(bloqueioNovaAssinatura(normalizarAcesso({ acesso_completo: false, assinatura: { plataforma: "corporativo", status: "pagamento_pendente" } }, 1)), null);
  // Sem dado, nao bloqueia.
  assert.equal(bloqueioNovaAssinatura(null), null);
  assert.equal(bloqueioNovaAssinatura({ desconhecido: true, acessoCompleto: false }), null);
});

test("Perfil usa a mesma regra: pendencia de pagamento tira o Assinar; verificar_assinatura nao", () => {
  assert.equal(descreverAcesso(acessoCom([item()])).acao, null);
  const verificar = descreverAcesso(acessoCom([item({ status: "ativa", acao: "verificar_assinatura" })]));
  assert.equal(verificar.acao, "assinar");
  assert.equal(verificar.assinaturasLoja.length, 1, "o item continua aparecendo com o botao da loja");
  assert.equal(descreverAcesso(acessoCom([])).acao, "assinar");
});

test("texto do bloqueio aponta a loja da pendencia e o Restaurar", () => {
  const t = textoBloqueioNovaAssinatura({ plataforma: "ios" });
  assert.equal(t.titulo, "Pagamento pendente");
  assert.match(t.mensagem, /App Store/);
  assert.match(t.mensagem, /Restaurar compras/);
  assert.equal(tituloDoErro({ code: "pendencia_loja" }), "Pagamento pendente");
});

test("comprar com pendencia: recusa ANTES da loja e da identidade; libera quando o estado oficial muda", async () => {
  const { backend, loja } = await preparar();
  loja.responderPedido = () => [compraIOS()];
  let estado = acessoCom([item()]);
  const ctx = await logarCom(1, async () => estado);
  await assert.rejects(compras.comprar(ctx, PLANO_IOS), (e) => {
    assert.equal(e.code, "pendencia_loja");
    assert.equal(e.plataformaLoja, "android");
    return true;
  });
  assert.equal(loja.pedidos.length, 0, "nenhuma folha de compra aberta");
  assert.equal(backend.chamadasPara("/assinaturas/identidade-compra").length, 0);
  assert.equal(compras.operacaoEmAndamento(), null, "a trava de operacao foi liberada");

  // Pagamento resolvido na loja: o /minha deixa de listar a pendencia.
  estado = acessoCom([]);
  const r = await compras.comprar(ctx, PLANO_IOS);
  assert.equal(r.tipo, "registrada");
  assert.equal(loja.pedidos.length, 1);
});

test("restaurar nao e bloqueado pela pendencia", async () => {
  const { loja } = await preparar();
  const ctx = await logarCom(1, async () => acessoCom([item()]));
  loja.disponiveis = [compraIOS()];
  const r = await compras.restaurar(ctx);
  assert.equal(r.registradas, 1);
});

test("gancho falhou ou sem estado conhecido: nao bloqueia (sem dado nao se inventa pendencia)", async () => {
  const { loja } = await preparar();
  loja.responderPedido = () => [compraIOS()];
  const ctx = await logarCom(1, async () => { throw new Error("sem rede"); });
  const r = await compras.comprar(ctx, PLANO_IOS);
  assert.equal(r.tipo, "registrada");
  assert.equal(loja.pedidos.length, 1);
});

test("sessao encerrada enquanto conferia a pendencia: para sem abrir a loja", async () => {
  const { loja } = await preparar();
  let liberar;
  const ctx = await logarCom(1, () => new Promise((res) => { liberar = res; }));
  const compra = compras.comprar(ctx, PLANO_IOS);
  await tick(5);
  await api.encerrarSessao();
  liberar(acessoCom([]));
  await assert.rejects(compra, { code: "sessao_encerrada" });
  assert.equal(loja.pedidos.length, 0);
});

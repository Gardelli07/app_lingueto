import { test } from "node:test";
import assert from "node:assert/strict";
import { comprar, processarCompra } from "../src/services/compras.js";
import {
  PLANO_ANDROID,
  UUID,
  compraAndroid,
  compraIOS,
  erroHttp,
  logar,
  preparar,
} from "./suporte/ambiente.mjs";

async function androidCom(confirmacao) {
  const { backend, loja } = await preparar({ plataforma: "android" });
  backend.validar = () => ({
    status: 201,
    body: confirmacao === undefined ? { status: "ativa" } : { status: "ativa", confirmacao_loja: confirmacao },
  });
  const { ctx } = await logar(1);
  // isAcknowledgedAndroid=false de proposito: o objeto da loja fica velho
  // depois que o backend confirma, e nao pode decidir nada.
  const r = await processarCompra(ctx, compraAndroid({ confirmada: false }));
  return { r, loja };
}

test("Android confirmado pelo backend: o app nao chama finishTransaction", async () => {
  const { r, loja } = await androidCom("confirmada");
  assert.equal(r.tipo, "registrada");
  assert.equal(r.confirmacao, "confirmada");
  assert.equal(loja.finalizadas.length, 0);
});

test("Android com confirmacao pendente: nao confirma", async () => {
  const { r, loja } = await androidCom("pendente");
  assert.equal(r.confirmacao, "pendente");
  assert.equal(loja.finalizadas.length, 0);
});

test("Android com confirmacao que falhou: preserva a validacao e deixa para o backend", async () => {
  const { r, loja } = await androidCom("falhou");
  assert.equal(r.tipo, "registrada");
  assert.equal(r.confirmacao, "falhou");
  assert.equal(r.finalizacao, "backend");
  assert.equal(r.acessoCompleto, true);
  assert.equal(loja.finalizadas.length, 0);
});

test("Android sem confirmacao_loja: incompatibilidade explicita, sem confirmar", async () => {
  const { r, loja } = await androidCom(undefined);
  assert.equal(r.tipo, "registrada");
  assert.equal(r.confirmacao, null);
  assert.equal(r.finalizacao, "incompativel");
  assert.equal(loja.finalizadas.length, 0);
});

test("Android com confirmacao nao_aplicavel: tambem incompativel, sem confirmar", async () => {
  const { r, loja } = await androidCom("nao_aplicavel");
  assert.equal(r.finalizacao, "incompativel");
  assert.equal(loja.finalizadas.length, 0);
});

test("Android com pagamento pendente: nem valida nem confirma", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  loja.responderPedido = () => [compraAndroid({ estado: "pending" })];
  const { ctx } = await logar(1);
  await assert.rejects(comprar(ctx, PLANO_ANDROID), { code: "pendente" });
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
  assert.equal(loja.finalizadas.length, 0);
});

test("compra pendente que depois e paga e processada pela conta certa", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  const { ctx } = await logar(1);
  const pendente = await processarCompra(ctx, compraAndroid({ token: "T1", estado: "pending" }));
  assert.equal(pendente.tipo, "pendente_pagamento");
  const paga = await processarCompra(ctx, compraAndroid({ token: "T1", estado: "purchased" }));
  assert.equal(paga.tipo, "registrada");
  const [v] = backend.chamadasPara("/assinaturas/validar-compra");
  assert.equal(v.token, "at-1");
  assert.equal(loja.finalizadas.length, 0);
});

for (const plataforma of ["ios", "android"]) {
  test(`${plataforma}: compra recusada pelo backend nao e finalizada`, async () => {
    const { backend, loja } = await preparar({ plataforma });
    backend.validar = () => erroHttp(403, "identidade_divergente");
    const { ctx } = await logar(1);
    const compra = plataforma === "ios" ? compraIOS({ conta: null }) : compraAndroid({ conta: null });
    const r = await processarCompra(ctx, compra);
    assert.equal(r.tipo, "outra_conta");
    assert.equal(r.definitivo, true);
    assert.equal(loja.finalizadas.length, 0);
  });
}

test("iOS validado: finishTransaction depois do 201", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  const { ctx } = await logar(1);
  const r = await processarCompra(ctx, compraIOS());
  assert.equal(r.tipo, "registrada");
  assert.equal(r.finalizacao, "finalizada");
  assert.equal(loja.finalizadas.length, 1);
  // O finish so acontece depois da validacao.
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1);
});

test("iOS validado sem Premium (assinatura ja expirada): ainda finaliza", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  backend.minha = () => ({ status: 200, body: { acesso_completo: false, origem_acesso: "nenhum" } });
  const { ctx } = await logar(1);
  const r = await processarCompra(ctx, compraIOS());
  assert.equal(r.acessoCompleto, false);
  assert.equal(loja.finalizadas.length, 1);
});

test("iOS com erro temporario: nao finaliza e pode reprocessar", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  backend.validar = () => new TypeError("Network request failed");
  const { ctx } = await logar(1);
  const r = await processarCompra(ctx, compraIOS());
  assert.equal(r.tipo, "falha_temporaria");
  assert.equal(r.erro.code, "conexao");
  assert.equal(r.definitivo, false);
  assert.equal(loja.finalizadas.length, 0);
});

test("iOS com finishTransaction falhando: registrada, mas pode ser reprocessada", async () => {
  const { loja } = await preparar({ plataforma: "ios" });
  let falhar = true;
  loja.finishTransaction = async () => {
    if (falhar) throw new Error("finish falhou");
  };
  const { ctx } = await logar(1);
  const t = compraIOS();
  const r1 = await processarCompra(ctx, t);
  assert.equal(r1.finalizacao, "falhou");
  assert.equal(r1.definitivo, false);
  falhar = false;
  const r2 = await processarCompra(ctx, t);
  assert.equal(r2.finalizacao, "finalizada");
});

test("iOS pertencente a outra conta: nao valida, nao finaliza, nao concede", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  const { ctx, acessos } = await logar(1);
  const r = await processarCompra(ctx, compraIOS({ conta: UUID[2] }));
  assert.equal(r.tipo, "outra_conta");
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
  assert.equal(loja.finalizadas.length, 0);
  assert.equal(acessos.length, 0);
});

test("identidade da loja em maiusculas e da mesma conta: segue para validacao", async () => {
  const { backend } = await preparar({ plataforma: "ios" });
  const { ctx } = await logar(1);
  const r = await processarCompra(ctx, compraIOS({ conta: UUID[1].toUpperCase() }));
  assert.equal(r.tipo, "registrada");
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1);
});

test("identidade da loja fora do formato UUID: tratada como de outra conta", async () => {
  const { backend } = await preparar({ plataforma: "android" });
  const { ctx } = await logar(1);
  const r = await processarCompra(ctx, compraAndroid({ conta: "hash-qualquer" }));
  assert.equal(r.tipo, "outra_conta");
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  __reiniciarComprasParaTestes,
  comprar,
  encerrarContextoCompras,
  processarCompra,
  restaurar,
} from "../src/services/compras.js";
import {
  PLANO_ANDROID,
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

test("dois toques simultaneos: uma unica compra na loja", async () => {
  const { loja } = await preparar();
  loja.responderPedido = () => [compraIOS()];
  const { ctx } = await logar(1);
  const primeira = comprar(ctx, PLANO_IOS);
  const segunda = comprar(ctx, PLANO_IOS); // mesmo tick, antes de qualquer await
  await assert.rejects(segunda, { code: "ocupado" });
  const r = await primeira;
  assert.equal(r.tipo, "registrada");
  assert.equal(loja.pedidos.length, 1);
});

test("compra e restauracao concorrentes: a segunda operacao e recusada", async () => {
  const { loja } = await preparar();
  const folha = adiado();
  loja.responderPedido = () => folha.promise;
  const { ctx } = await logar(1);
  const compra = comprar(ctx, PLANO_IOS);
  await aguardarAte(() => loja.pedidos.length === 1);
  await assert.rejects(restaurar(ctx), { code: "ocupado" });
  assert.equal(loja.restauracoes, 0);
  folha.resolve([compraIOS()]);
  await compra;
});

test("dois eventos para o mesmo token (Android): uma validacao", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  const validacao = adiado();
  backend.validar = () => validacao.promise;
  await logar(1);
  const c = compraAndroid({ token: "TokenX" });
  loja.emitir(c);
  loja.emitir({ ...c });
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);
  validacao.resolve({ status: 201, body: { confirmacao_loja: "confirmada" } });
  await tick(30);
  loja.emitir({ ...c }); // depois de concluida: continua deduplicada
  await tick(30);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1);
});

test("observador e restauracao com a mesma transacao (iOS): uma validacao e um finish", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  const validacao = adiado();
  backend.validar = () => validacao.promise;
  const { ctx } = await logar(1);
  const t = compraIOS({ transactionId: "2000000042" });
  loja.disponiveis = [t];
  loja.emitir(t);
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);
  const restauracao = restaurar(ctx);
  await tick(20);
  validacao.resolve({ status: 201, body: { confirmacao_loja: "nao_aplicavel" } });
  const r = await restauracao;
  assert.equal(r.registradas, 1);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1);
  assert.equal(loja.finalizadas.length, 1);
});

test("dois tokens diferentes do mesmo SKU (inclusive so na caixa): duas validacoes", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  await logar(1);
  loja.emitir(compraAndroid({ token: "tokenAbc" }));
  loja.emitir(compraAndroid({ token: "TOKENABC" }));
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 2);
  const tokens = backend.chamadasPara("/assinaturas/validar-compra").map((c) => c.corpo.token_compra).sort();
  assert.deepEqual(tokens, ["TOKENABC", "tokenAbc"]);
});

test("iOS: renovacoes com o mesmo originalTransactionId e transactionIds diferentes nao se confundem", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  await logar(1);
  loja.emitir({ ...compraIOS({ transactionId: "2000000100" }), originalTransactionIdentifierIOS: "2000000001" });
  loja.emitir({ ...compraIOS({ transactionId: "2000000101" }), originalTransactionIdentifierIOS: "2000000001" });
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 2);
  await aguardarAte(() => loja.finalizadas.length === 2);
});

test("falha temporaria seguida de reprocessamento", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  let tentativas = 0;
  backend.validar = () => {
    tentativas += 1;
    return tentativas === 1 ? erroHttp(503) : { status: 201, body: { confirmacao_loja: "nao_aplicavel" } };
  };
  const { ctx } = await logar(1);
  const t = compraIOS();
  const r1 = await processarCompra(ctx, t);
  assert.equal(r1.tipo, "falha_temporaria");
  assert.equal(r1.erro.code, "backend_indisponivel");
  assert.equal(loja.finalizadas.length, 0, "falha temporaria nao finaliza");
  const r2 = await processarCompra(ctx, t);
  assert.equal(r2.tipo, "registrada");
  assert.equal(loja.finalizadas.length, 1);
});

test("observador removido: eventos depois do logout sao ignorados", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  const { ctx } = await logar(1);
  assert.equal(loja.ouvintesCompra.size, 1);
  encerrarContextoCompras(ctx);
  assert.equal(loja.ouvintesCompra.size, 0);
  assert.equal(loja.ouvintesErro.size, 0);
  loja.emitir(compraIOS());
  await tick(20);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
});

test("troca de conta mantem um unico conjunto de observadores", async () => {
  const { loja } = await preparar({ plataforma: "ios" });
  await logar(1);
  await logar(2);
  await logar(1);
  assert.equal(loja.ouvintesCompra.size, 1);
  assert.equal(loja.ouvintesErro.size, 1);
});

test("erro atrasado da loja nao encerra uma compra nova", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  const identidade = adiado();
  backend.identidade = () => identidade.promise;
  loja.responderPedido = () => [compraIOS({ transactionId: "2000000200" })];
  const { ctx } = await logar(1);
  const compra = comprar(ctx, PLANO_IOS);
  await aguardarAte(() => backend.chamadasPara("/assinaturas/identidade-compra").length === 1);
  loja.emitirErro({ code: "user-cancelled", message: "de uma compra anterior" });
  identidade.resolve({ status: 200, body: { identificador: UUID[1] } });
  const r = await compra;
  assert.equal(r.tipo, "registrada");
});

test("erro da loja com a folha aberta encerra a compra atual", async () => {
  const { loja } = await preparar({ plataforma: "ios" });
  const folha = adiado();
  loja.responderPedido = () => folha.promise;
  const { ctx } = await logar(1);
  const compra = comprar(ctx, PLANO_IOS);
  await aguardarAte(() => loja.pedidos.length === 1);
  loja.emitirErro({ code: "user-cancelled" });
  await assert.rejects(compra, { code: "cancelada" });
  folha.resolve([]);
});

test("retorno vazio do requestPurchase com o evento chegando depois: compra concluida", async () => {
  const { loja } = await preparar({ plataforma: "ios" });
  loja.responderPedido = () => {
    setTimeout(() => loja.emitir(compraIOS({ transactionId: "2000000300" })), 20);
    return [];
  };
  const { ctx } = await logar(1);
  const r = await comprar(ctx, PLANO_IOS);
  assert.equal(r.tipo, "registrada");
  assert.equal(r.acessoCompleto, true);
});

test("retorno vazio sem evento: resposta 'aguardando_loja', sem erro e sem acesso", async () => {
  const { loja } = await preparar({ plataforma: "ios" });
  __reiniciarComprasParaTestes({ esperaMs: 30 });
  loja.responderPedido = () => [];
  const { ctx } = await logar(1);
  const r = await comprar(ctx, PLANO_IOS);
  assert.deepEqual(r, { tipo: "aguardando_loja" });
  __reiniciarComprasParaTestes();
});

test("Android: renovacao de outra assinatura durante a compra nao conclui a compra errada", async () => {
  const { loja, backend } = await preparar({ plataforma: "android" });
  __reiniciarComprasParaTestes({ esperaMs: 60 });
  loja.responderPedido = () => {
    // Mesmo SKU "premium", mas sem identidade (compra antiga): nao e desta folha.
    setTimeout(() => loja.emitir(compraAndroid({ token: "antigo", conta: null })), 5);
    return [];
  };
  const { ctx } = await logar(1);
  const r = await comprar(ctx, PLANO_ANDROID);
  assert.deepEqual(r, { tipo: "aguardando_loja" });
  // A compra antiga foi processada pelo observador, por fora da folha.
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);
  __reiniciarComprasParaTestes();
});

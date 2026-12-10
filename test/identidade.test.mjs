import { test } from "node:test";
import assert from "node:assert/strict";
import { comprar } from "../src/services/compras.js";
import { buscarIdentidadeCompra } from "../src/services/assinaturas.js";
import {
  PLANO_ANDROID,
  PLANO_IOS,
  UUID,
  compraAndroid,
  compraIOS,
  erroHttp,
  logar,
  preparar,
} from "./suporte/ambiente.mjs";

test("UUID valido do backend e devolvido em minusculas", async () => {
  const { backend } = await preparar();
  backend.identidade = () => ({ status: 200, body: { identificador: UUID[1].toUpperCase() } });
  await logar(1);
  assert.equal(await buscarIdentidadeCompra(), UUID[1]);
});

test("UUID invalido: nao abre a loja", async () => {
  const { backend, loja } = await preparar();
  backend.identidade = () => ({ status: 200, body: { identificador: "usuario-1@email" } });
  const { ctx } = await logar(1);
  await assert.rejects(comprar(ctx, PLANO_IOS), { code: "identidade_indisponivel" });
  assert.equal(loja.pedidos.length, 0);
});

test("rota de identidade indisponivel (503): nao abre a loja", async () => {
  const { backend, loja } = await preparar();
  backend.identidade = () => erroHttp(503);
  const { ctx } = await logar(1);
  await assert.rejects(comprar(ctx, PLANO_IOS), { code: "identidade_indisponivel" });
  assert.equal(loja.pedidos.length, 0);
});

test("rota de identidade sem rede: nao abre a loja", async () => {
  const { backend, loja } = await preparar();
  backend.identidade = () => new TypeError("Network request failed");
  const { ctx } = await logar(1);
  await assert.rejects(comprar(ctx, PLANO_IOS), { code: "conexao" });
  assert.equal(loja.pedidos.length, 0);
});

test("HTTP 404 de backend antigo: nao abre a loja e pede atualizacao/espera", async () => {
  const { backend, loja } = await preparar();
  backend.identidade = () => erroHttp(404);
  const { ctx } = await logar(1);
  await assert.rejects(comprar(ctx, PLANO_IOS), (e) => {
    assert.equal(e.code, "identidade_indisponivel");
    assert.match(e.message, /indisponíveis|atualize/i);
    return true;
  });
  assert.equal(loja.pedidos.length, 0);
});

test("Android: obfuscatedAccountId com o UUID da conta no pedido", async () => {
  const { loja } = await preparar({ plataforma: "android" });
  loja.responderPedido = () => [compraAndroid({ conta: UUID[1] })];
  const { ctx } = await logar(1);
  await comprar(ctx, PLANO_ANDROID);
  assert.deepEqual(loja.pedidos[0], {
    request: {
      google: {
        skus: ["premium"],
        subscriptionOffers: [{ sku: "premium", offerToken: "oferta-anual" }],
        obfuscatedAccountId: UUID[1],
      },
    },
    type: "subs",
  });
});

test("iOS: appAccountToken com o UUID da conta no pedido", async () => {
  const { loja } = await preparar({ plataforma: "ios" });
  loja.responderPedido = () => [compraIOS({ conta: UUID[1] })];
  const { ctx } = await logar(1);
  await comprar(ctx, PLANO_IOS);
  assert.deepEqual(loja.pedidos[0], {
    request: { apple: { sku: "com.shironora.lingueto.anual", appAccountToken: UUID[1] } },
    type: "subs",
  });
});

test("iOS: validar-compra manda o transactionId como token_compra (sem JWS)", async () => {
  const { loja, backend } = await preparar({ plataforma: "ios" });
  loja.responderPedido = () => [compraIOS({ transactionId: "2000000777" })];
  const { ctx } = await logar(1);
  await comprar(ctx, PLANO_IOS);
  const [validacao] = backend.chamadasPara("/assinaturas/validar-compra");
  assert.deepEqual(validacao.corpo, {
    plataforma: "ios",
    id_transacao: "2000000777",
    token_compra: "2000000777",
    id_produto: "com.shironora.lingueto.anual",
  });
});

test("Android: validar-compra manda o purchaseToken completo", async () => {
  const { loja, backend } = await preparar({ plataforma: "android" });
  loja.responderPedido = () => [compraAndroid({ token: "Token.Completo-ABC_xyz" })];
  const { ctx } = await logar(1);
  await comprar(ctx, PLANO_ANDROID);
  const [validacao] = backend.chamadasPara("/assinaturas/validar-compra");
  assert.deepEqual(validacao.corpo, {
    plataforma: "android",
    token_compra: "Token.Completo-ABC_xyz",
    id_produto: "premium",
  });
});

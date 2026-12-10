import { test } from "node:test";
import assert from "node:assert/strict";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api, {
  SessaoEncerradaError,
  encerrarSessao,
  obterSessaoAtual,
  setOnAuthFailure,
} from "../src/services/api.js";
import { comprar, encerrarContextoCompras, processarCompra } from "../src/services/compras.js";
import {
  aplicarAcessoAoUsuario,
  criarAtualizadorAcesso,
  normalizarAcesso,
} from "../src/services/acessoPremium.js";
import {
  PLANO_IOS,
  UUID,
  adiado,
  aguardarAte,
  compraIOS,
  logar,
  preparar,
  tick,
} from "./suporte/ambiente.mjs";

test("logout durante a consulta de identidade: a loja nao abre", async () => {
  const { backend, loja } = await preparar();
  const identidade = adiado();
  backend.identidade = () => identidade.promise;
  const { ctx } = await logar(1);
  const compra = comprar(ctx, PLANO_IOS);
  await aguardarAte(() => backend.chamadasPara("/assinaturas/identidade-compra").length === 1);
  encerrarContextoCompras(ctx);
  await encerrarSessao();
  identidade.resolve({ status: 200, body: { identificador: UUID[1] } });
  await assert.rejects(compra, { code: "sessao_encerrada" });
  assert.equal(loja.pedidos.length, 0);
});

test("troca de conta com a folha da loja aberta: a compra nao vai para a conta nova", async () => {
  const { backend, loja } = await preparar();
  const folha = adiado();
  loja.responderPedido = () => folha.promise;
  const { ctx } = await logar(1);
  const compra = comprar(ctx, PLANO_IOS);
  compra.catch(() => {}); // encerra assim que a conta muda (checado abaixo)
  await aguardarAte(() => loja.pedidos.length === 1);

  await logar(2); // contexto novo, observadores novos
  const transacao = compraIOS({ conta: UUID[1] });
  loja.emitir(transacao); // a loja entrega a compra da conta 1 com a 2 logada
  folha.resolve([transacao]);

  await assert.rejects(compra, { code: "sessao_encerrada" });
  await tick(20);
  const validacoes = backend.chamadasPara("/assinaturas/validar-compra");
  assert.equal(validacoes.length, 0, "a compra da conta 1 nao pode ser validada com a sessao da conta 2");
  assert.equal(loja.finalizadas.length, 0);
});

test("troca de conta durante a validacao: resposta descartada, sem finalizar, sem acesso", async () => {
  const { backend, loja } = await preparar();
  const validacao = adiado();
  backend.validar = () => validacao.promise;
  const { ctx, acessos } = await logar(1);
  const processamento = processarCompra(ctx, compraIOS({ conta: UUID[1] }));
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);

  await logar(2);
  validacao.resolve({ status: 201, body: { status: "ativa", confirmacao_loja: "nao_aplicavel" } });
  const r = await processamento;

  assert.equal(r.tipo, "sessao_encerrada");
  assert.equal(loja.finalizadas.length, 0);
  assert.equal(acessos.length, 0);
  const [enviada] = backend.chamadasPara("/assinaturas/validar-compra");
  assert.equal(enviada.token, "at-1", "a validacao sai com o token da conta que iniciou");
});

test("troca de conta durante o refresh: a renovacao antiga nao sobrescreve os tokens novos", async () => {
  const { backend } = await preparar();
  const refresh = adiado();
  backend.refresh = () => refresh.promise;
  backend.tokenExpirado.add("at-1");
  await logar(1);
  const pedido = api.get("/assinaturas/minha");
  await aguardarAte(() => backend.chamadasPara("/auth/refresh").length === 1);

  await logar(2);
  refresh.resolve({ status: 200, body: { access_token: "at-1-novo", refresh_token: "rt-1-novo" } });

  await assert.rejects(pedido, SessaoEncerradaError);
  await tick(20);
  assert.equal(obterSessaoAtual().accessToken, "at-2");
  assert.equal(AsyncStorage.__dados.get("@lingueto:access_token"), "at-2");
  assert.equal(AsyncStorage.__dados.get("@lingueto:refresh_token"), "rt-2");
  assert.equal(
    backend.chamadas.filter((c) => c.token === "at-1-novo").length,
    0,
    "nenhuma repeticao com o token renovado da sessao antiga",
  );
});

test("falha de refresh de uma sessao antiga nao desloga a sessao nova", async () => {
  const { backend } = await preparar();
  let deslogou = 0;
  setOnAuthFailure(() => {
    deslogou += 1;
  });
  const refresh = adiado();
  backend.refresh = () => refresh.promise;
  backend.tokenExpirado.add("at-1");
  await logar(1);
  const pedido = api.get("/perfil");
  await aguardarAte(() => backend.chamadasPara("/auth/refresh").length === 1);

  await logar(2);
  refresh.resolve({ status: 401, body: { message: "refresh revogado" } });

  await assert.rejects(pedido, SessaoEncerradaError);
  assert.equal(deslogou, 0);
  assert.equal(obterSessaoAtual().accessToken, "at-2");
  setOnAuthFailure(null);
});

test("falha de refresh da sessao atual desloga uma vez", async () => {
  const { backend } = await preparar();
  let deslogou = 0;
  setOnAuthFailure(() => {
    deslogou += 1;
  });
  backend.refresh = () => ({ status: 401, body: { message: "refresh revogado" } });
  backend.tokenExpirado.add("at-1");
  await logar(1);
  await assert.rejects(api.get("/perfil"), { status: 401 });
  assert.equal(deslogou, 1);
  assert.equal(obterSessaoAtual(), null);
  setOnAuthFailure(null);
});

test("retry apos 401 usa o token renovado da propria sessao", async () => {
  const { backend } = await preparar();
  backend.tokenExpirado.add("at-1");
  backend.outras = (req) => ({ status: 200, body: { token: req.token } });
  await logar(1);
  const resposta = await api.get("/perfil");
  assert.equal(resposta.token, "at-1-novo");
  const tokens = backend.chamadasPara("/perfil").map((c) => c.token);
  assert.deepEqual(tokens, ["at-1", "at-1-novo"]);
});

test("retry com chamada presa a sessao encerrada nao sai com a conta nova", async () => {
  const { backend } = await preparar();
  const { sessao } = await logar(1);
  await logar(2);
  await assert.rejects(api.get("/perfil", { sessao }), SessaoEncerradaError);
  assert.equal(backend.chamadasPara("/perfil").length, 0);
});

test("resposta lenta de uma sessao antiga e descartada", async () => {
  const { backend } = await preparar();
  const lenta = adiado();
  backend.outras = () => lenta.promise;
  await logar(1);
  const pedido = api.get("/perfil");
  await aguardarAte(() => backend.chamadasPara("/perfil").length === 1);
  await logar(2);
  lenta.resolve({ status: 200, body: { nome: "conta 1" } });
  await assert.rejects(pedido, SessaoEncerradaError);
});

test("resposta antiga do /minha nao altera o perfil da conta atual", () => {
  const usuarioAtual = { id: 2, plano: "gratuito" };
  const acessoDaConta1 = normalizarAcesso({ acesso_completo: true, origem_acesso: "loja" }, 1);
  assert.equal(aplicarAcessoAoUsuario(usuarioAtual, 1, acessoDaConta1), usuarioAtual);
  // Mesmo chamando com o id certo, um estado de outra conta e recusado.
  assert.equal(aplicarAcessoAoUsuario(usuarioAtual, 2, acessoDaConta1), usuarioAtual);
});

test("atualizacao de acesso de sessao encerrada nao aplica nada", async () => {
  const { backend } = await preparar();
  const minha = adiado();
  backend.minha = () => minha.promise;
  const { sessao } = await logar(1);
  const aplicados = [];
  const atualizador = criarAtualizadorAcesso({
    buscar: (s) => api.get("/assinaturas/minha", { sessao: s }),
    aplicar: (s, r) => aplicados.push(r),
    falhar: () => aplicados.push("falha"),
    sessaoValida: (s) => s === obterSessaoAtual(),
  });
  const p = atualizador.atualizar(sessao, { forcar: true });
  await aguardarAte(() => backend.chamadasPara("/assinaturas/minha").length === 1);
  await logar(2);
  minha.resolve({ status: 200, body: { acesso_completo: true } });
  assert.equal(await p, false);
  assert.deepEqual(aplicados, []);
});

test("login novo enquanto a gravacao do logout ainda esta na fila: fica a sessao nova", async () => {
  await preparar();
  AsyncStorage.__definirAtraso(15);
  await logar(1);
  const fim = encerrarSessao();
  const novo = logar(2);
  await Promise.all([fim, novo]);
  await tick(60);
  assert.equal(AsyncStorage.__dados.get("@lingueto:access_token"), "at-2");
  AsyncStorage.__definirAtraso(0);
});

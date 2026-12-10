import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiError } from "../src/services/api.js";
import { erroDaApi } from "../src/services/errosCompra.js";
import { comprar, processarCompra, reconciliar, restaurar } from "../src/services/compras.js";
import {
  PLANO_IOS,
  UUID,
  aguardarAte,
  compraAndroid,
  compraIOS,
  erroHttp,
  logar,
  preparar,
  tick,
} from "./suporte/ambiente.mjs";

// ------------------------------------------------------------ restauracao --

test("restauracao legitima da mesma conta (iOS)", async () => {
  const { loja } = await preparar({ plataforma: "ios" });
  loja.disponiveis = [compraIOS({ conta: UUID[1] })];
  const { ctx, acessos } = await logar(1);
  const r = await restaurar(ctx);
  assert.equal(loja.restauracoes, 1, "sincroniza com a loja");
  assert.equal(r.registradas, 1);
  assert.equal(r.acessoCompleto, true);
  assert.equal(acessos.length, 1);
  assert.equal(loja.finalizadas.length, 1);
});

test("restauracao em aparelho novo, compra legada sem identificador: backend decide", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  loja.disponiveis = [compraIOS({ conta: null })];
  const { ctx } = await logar(1);
  const r = await restaurar(ctx);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1);
  assert.equal(r.registradas, 1);
});

test("restauracao indevida: compra de outra conta nao vai ao backend nem e finalizada", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  loja.disponiveis = [compraIOS({ conta: UUID[2] })];
  const { ctx } = await logar(1);
  const r = await restaurar(ctx);
  assert.equal(r.outraConta, 1);
  assert.equal(r.registradas, 0);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
  assert.equal(loja.finalizadas.length, 0);
  assert.equal(r.acessoCompleto, false);
});

test("restauracao processa todas as compras, nao so a mais recente", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  loja.disponiveis = [
    compraAndroid({ token: "recente", data: 2000, conta: UUID[2] }),
    compraAndroid({ token: "antiga", data: 1000, conta: UUID[1], confirmada: true }),
  ];
  const { ctx } = await logar(1);
  const r = await restaurar(ctx);
  assert.equal(r.encontradas, 2);
  assert.equal(r.outraConta, 1);
  assert.equal(r.registradas, 1);
  const [v] = backend.chamadasPara("/assinaturas/validar-compra");
  assert.equal(v.corpo.token_compra, "antiga");
});

test("restauracao com compra legada em revisao: protocolo para o suporte", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  backend.validar = () => erroHttp(409, "titularidade_em_revisao", { protocolo: "12345" });
  loja.disponiveis = [compraAndroid({ conta: null, confirmada: true })];
  const { ctx } = await logar(1);
  const r = await restaurar(ctx);
  assert.equal(r.recusas.length, 1);
  assert.equal(r.recusas[0].code, "titularidade_em_revisao");
  assert.equal(r.recusas[0].protocolo, "12345");
  assert.match(r.recusas[0].message, /12345/);
});

test("restauracao com /minha indisponivel: registrada, acesso nao confirmado", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  backend.minha = () => erroHttp(503);
  loja.disponiveis = [compraIOS()];
  const { ctx } = await logar(1);
  const r = await restaurar(ctx);
  assert.equal(r.registradas, 1);
  assert.equal(r.acessoConfirmado, false);
  assert.equal(r.erroAcesso.code, "backend_indisponivel");
});

test("restauracao sem compras nao chama o backend", async () => {
  const { backend } = await preparar({ plataforma: "ios" });
  const { ctx } = await logar(1);
  const r = await restaurar(ctx);
  assert.equal(r.encontradas, 0);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
});

test("restauracao limita a quantidade de compras processadas", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  loja.disponiveis = Array.from({ length: 9 }, (_, i) => compraAndroid({ token: `T${i}`, confirmada: true }));
  const { ctx } = await logar(1);
  // Etapa 3.2: a restauracao revalida (ignora o cache), entao conta so as
  // chamadas feitas por ela, separadas das da reconciliacao do login.
  const antes = backend.chamadasPara("/assinaturas/validar-compra").length;
  await restaurar(ctx);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length - antes, 5);
});

// --------------------------------------------------------- reconciliacao --

test("reconciliacao Android ao abrir: compra paga e nao confirmada e processada", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  loja.disponiveis = [compraAndroid({ token: "sem-ack", confirmada: false })];
  await logar(1);
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);
});

test("reconciliacao Android: compra ja confirmada da conta, sem acesso na interface, e revalidada", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  loja.disponiveis = [compraAndroid({ token: "com-ack", confirmada: true, conta: UUID[1] })];
  const { ctx } = await logar(1, { ativar: false });
  const r = await reconciliar(ctx, { temAcesso: () => false }).catch(() => null);
  // contexto nao ativo: nada acontece
  assert.deepEqual(r, []);
  const { ctx: ativo } = await logar(1, { temAcesso: () => false });
  await aguardarAte(() => backend.chamadasPara("/assinaturas/validar-compra").length === 1);
  assert.ok(ativo);
});

test("reconciliacao Android: ja confirmada e com Premium na interface nao e revalidada", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  loja.disponiveis = [compraAndroid({ token: "com-ack", confirmada: true, conta: UUID[1] })];
  await logar(1, { temAcesso: () => true });
  await tick(30);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
});

test("reconciliacao Android: compra confirmada sem identificador (legada) nao e enviada sozinha", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  loja.disponiveis = [compraAndroid({ token: "legada", confirmada: true, conta: null })];
  await logar(1, { temAcesso: () => false });
  await tick(30);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
});

test("reconciliacao Android: compra nao confirmada de outra conta nao vai ao backend", async () => {
  const { backend, loja } = await preparar({ plataforma: "android" });
  loja.disponiveis = [compraAndroid({ token: "da-conta-2", confirmada: false, conta: UUID[2] })];
  const { segundoPlano } = await logar(1);
  await aguardarAte(() => segundoPlano.length === 1);
  assert.equal(segundoPlano[0].r.tipo, "outra_conta");
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 0);
});

// ----------------------------------------------------------------- erros --

async function compraComErro(resposta) {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  backend.validar = () => resposta;
  loja.responderPedido = () => [compraIOS()];
  const { ctx } = await logar(1);
  return { promessa: comprar(ctx, PLANO_IOS), loja };
}

test("HTTP 403 identidade_divergente: outra conta, sem sugerir restaurar", async () => {
  const { promessa, loja } = await compraComErro(erroHttp(403, "identidade_divergente"));
  await assert.rejects(promessa, (e) => {
    assert.equal(e.code, "outra_conta");
    assert.doesNotMatch(e.message, /Restaurar/i);
    return true;
  });
  assert.equal(loja.finalizadas.length, 0);
});

test("HTTP 409 com protocolo: titularidade em revisao com o protocolo", async () => {
  const { promessa } = await compraComErro(erroHttp(409, "titularidade_em_revisao", { protocolo: "98765" }));
  await assert.rejects(promessa, (e) => {
    assert.equal(e.code, "titularidade_em_revisao");
    assert.equal(e.protocolo, "98765");
    assert.match(e.message, /98765/);
    return true;
  });
});

test("HTTP 409 sem protocolo: revisao sem inventar protocolo", async () => {
  const { promessa } = await compraComErro(erroHttp(409, "titularidade_em_revisao"));
  await assert.rejects(promessa, (e) => {
    assert.equal(e.code, "titularidade_em_revisao");
    assert.equal(e.protocolo, null);
    assert.doesNotMatch(e.message, /protocolo \d/);
    return true;
  });
});

test("HTTP 409 identidade_obrigatoria: atualizar o app", async () => {
  const { promessa } = await compraComErro(erroHttp(409, "identidade_obrigatoria"));
  await assert.rejects(promessa, { code: "atualizar_app" });
});

test("testador nao autorizado (403 compra_teste_nao_autorizada)", async () => {
  const { promessa, loja } = await compraComErro(erroHttp(403, "compra_teste_nao_autorizada"));
  await assert.rejects(promessa, { code: "teste_nao_autorizado" });
  assert.equal(loja.finalizadas.length, 0);
});

test("HTTP 503 na validacao: indisponivel, sem prometer liberacao", async () => {
  const { promessa, loja } = await compraComErro(erroHttp(503));
  await assert.rejects(promessa, (e) => {
    assert.equal(e.code, "backend_indisponivel");
    assert.doesNotMatch(e.message, /não será cobrad|liberado automaticamente/i);
    return true;
  });
  assert.equal(loja.finalizadas.length, 0);
});

test("HTTP 501 (validacao nao configurada) e tratado como indisponivel", async () => {
  const { promessa } = await compraComErro(erroHttp(501));
  await assert.rejects(promessa, { code: "backend_indisponivel" });
});

test("erro sem detalhes estruturados nao quebra a traducao", () => {
  const e = erroDaApi(new ApiError("Falhou", 409, null), "validacao");
  assert.equal(e.code, "recusada");
  assert.equal(e.protocolo, null);
  const e2 = erroDaApi(new ApiError("Falhou", 409, "texto puro"), "validacao");
  assert.equal(e2.code, "recusada");
});

test("protocolo em formato inesperado e ignorado", () => {
  const e = erroDaApi(new ApiError("x", 409, { detalhes: { motivo: "titularidade_em_revisao", protocolo: "<script>" } }), "validacao");
  assert.equal(e.protocolo, null);
});

test("compra registrada sem acesso confirmado e distinta de falha", async () => {
  const { backend } = await preparar({ plataforma: "ios" });
  backend.minha = () => new TypeError("offline");
  const { ctx } = await logar(1);
  const r = await processarCompra(ctx, compraIOS());
  assert.equal(r.tipo, "registrada");
  assert.equal(r.acessoConfirmado, false);
});

test("resultado em segundo plano: revisao chega ao AuthContext para aviso", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  backend.validar = () => erroHttp(409, "titularidade_em_revisao", { protocolo: "555" });
  const { segundoPlano } = await logar(1);
  loja.emitir(compraIOS({ conta: null }));
  await aguardarAte(() => segundoPlano.length === 1);
  assert.equal(segundoPlano[0].r.erro.protocolo, "555");
  assert.equal(loja.finalizadas.length, 0, "em revisao nao e finalizada");
});

test("recusa definitiva nao e reenviada na mesma sessao (sem ciclo de alertas)", async () => {
  const { backend, loja } = await preparar({ plataforma: "ios" });
  backend.validar = () => erroHttp(409, "titularidade_em_revisao", { protocolo: "555" });
  const { segundoPlano } = await logar(1);
  const t = compraIOS({ conta: null });
  loja.emitir(t);
  await aguardarAte(() => segundoPlano.length === 1);
  loja.emitir({ ...t });
  await tick(30);
  assert.equal(backend.chamadasPara("/assinaturas/validar-compra").length, 1);
});

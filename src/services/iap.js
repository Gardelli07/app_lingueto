import { Linking, Platform } from "react-native";
import { CompraError, erroDaLoja } from "./errosCompra";

export { CompraError };

// Adaptador da loja (expo-iap): catalogo, pedido de compra, observadores,
// consulta de compras e finalizacao. Quem decide o que fazer com cada compra
// e o processador central em ./compras.js.

const ANDROID = Platform.OS === "android";
// Lido a cada chamada (e nao so na carga do modulo) para os testes poderem
// simular as duas plataformas.
const ehAndroid = () => Platform.OS === "android";

// IDs cadastrados no App Store Connect (grupo "Lingueto Premium") e mapeados
// para o plano "base" no backend (banco/PRODUTOS_LOJA_APPLE.sql, no
// api_lingueto). Preco, nome e oferta do 1o ano vem do catalogo da loja
// (buscarPlanos), nunca daqui.
export const PRODUTO_MENSAL = "com.shironora.lingueto.mensal";
export const PRODUTO_ANUAL = "com.shironora.lingueto.anual";
export const PRODUTOS_ASSINATURA = [PRODUTO_MENSAL, PRODUTO_ANUAL];

// No Google Play e o contrario da Apple: um produto so ("premium"), com
// mensal e anual como base plans dentro dele. Cada oferta (base plan puro ou
// a oferta "primeiro-ano" do anual) tem um offerToken, e e ele que a compra
// precisa receber, nao so o produto.
export const PRODUTO_ANDROID = "premium";
const PACOTE_ANDROID = "com.shironora.lingueto";
const BASE_PLAN_MENSAL = "mensal";
const BASE_PLAN_ANUAL = "anual";
const OFERTA_PRIMEIRO_ANO = "primeiro-ano";

export function produtosDaPlataforma() {
  return ehAndroid() ? [PRODUTO_ANDROID] : PRODUTOS_ASSINATURA;
}

export const COMPRA_SUPORTADA = Platform.OS === "ios" || ANDROID;

// Textos de cada loja, pela `plataforma` do backend ("ios" | "android").
export const LOJAS = {
  android: {
    nome: "Google Play",
    na: "no Google Play",
    a: "ao Google Play",
    com: "com o Google Play",
    nestaConta: "nesta conta do Google",
    mesmaConta: "a mesma conta do Google",
    caminhoAssinaturas:
      "Google Play > foto do perfil > Pagamentos e assinaturas > Assinaturas",
  },
  ios: {
    nome: "App Store",
    na: "na App Store",
    a: "à App Store",
    com: "com a App Store",
    nestaConta: "neste Apple ID",
    mesmaConta: "o mesmo Apple ID",
    caminhoAssinaturas: "Ajustes > [seu nome] > Assinaturas",
  },
};

// Loja do aparelho atual: e onde uma compra nova acontece.
export const LOJA = ANDROID ? LOJAS.android : LOJAS.ios;

const URL_ASSINATURAS_GOOGLE_PLAY = `https://play.google.com/store/account/subscriptions?sku=${PRODUTO_ANDROID}&package=${PACOTE_ANDROID}`;

// A Apple so deixa gerenciar assinatura num aparelho Apple: uma assinatura
// da App Store nao abre a partir do Android.
export function podeAbrirGerenciamento(plataforma) {
  return plataforma === "android" || Platform.OS === "ios";
}

// O expo-iap so e carregado sob demanda: o modulo nativo nao existe no Expo
// Go, na web nem em builds de dev client gerados antes da lib entrar no
// projeto, e um import no topo derrubaria o app nesses casos.
let iapModule;
function iap() {
  if (iapModule === undefined) {
    try {
      iapModule = COMPRA_SUPORTADA ? require("expo-iap") : null;
    } catch {
      iapModule = null;
    }
  }
  if (!iapModule) {
    throw new CompraError(
      "As compras não estão disponíveis nesta versão do app.",
      "indisponivel",
    );
  }
  return iapModule;
}

// So para os testes automatizados (test/): troca o expo-iap por um simulado.
export function __definirModuloLojaParaTestes(modulo) {
  iapModule = modulo;
  conexao = null;
}

export function paraCompraError(error) {
  if (error instanceof CompraError) return error;
  if (iapModule?.isUserCancelledError?.(error)) {
    return new CompraError("Compra cancelada.", "cancelada", { causa: error });
  }
  return erroDaLoja(error, LOJA.na);
}

let conexao = null;

export function conectar() {
  if (!conexao) {
    conexao = Promise.resolve()
      .then(() => iap().initConnection())
      .catch((error) => {
        conexao = null;
        if (error instanceof CompraError) throw error;
        throw new CompraError(
          `Não foi possível conectar ${LOJA.a}. Tente novamente mais tarde.`,
          "indisponivel",
          { causa: error },
        );
      });
  }
  return conexao;
}

// Catalogo do paywall no mesmo formato nas duas lojas:
//   { mensal: Plano | null, anual: Plano | null }
//   Plano = { preco, ofertaPrimeiroAno: { preco, descontoPct } | null, compra }
// `preco` e o preco cheio ja formatado pela loja. `ofertaPrimeiroAno` so vem
// quando o usuario tem direito a ela. `compra` e o que comprar() recebe.
export async function buscarPlanos() {
  const lib = iap();
  await conectar();
  let produtos;
  try {
    produtos =
      (await lib.fetchProducts({ skus: produtosDaPlataforma(), type: "subs" })) ??
      [];
  } catch (error) {
    throw paraCompraError(error);
  }
  return ehAndroid() ? planosAndroid(produtos) : planosIOS(produtos);
}

function descontoPct(valor, cheio) {
  return valor > 0 && cheio > valor
    ? Math.round((1 - valor / cheio) * 100)
    : null;
}

async function planosIOS(produtos) {
  const porId = Object.fromEntries(produtos.map((p) => [p.id, p]));
  const mensal = porId[PRODUTO_MENSAL];
  const anual = porId[PRODUTO_ANUAL];
  const elegivel = anual ? await elegivelOfertaIntrodutoriaIOS(anual) : false;

  const plano = (produto, oferta) =>
    produto
      ? {
          preco: produto.displayPrice,
          ofertaPrimeiroAno: oferta,
          compra: { sku: produto.id },
        }
      : null;

  return {
    mensal: plano(mensal, null),
    anual: plano(anual, elegivel ? ofertaDoPrimeiroAnoIOS(anual) : null),
  };
}

// Oferta do anual configurada na App Store: 1 ano pago adiantado com desconto.
// Qualquer outro formato cai no preco cheio, que e o que a folha cobra.
function ofertaDoPrimeiroAnoIOS(produto) {
  const umAnoAdiantado =
    produto.introductoryPricePaymentModeIOS === "pay-up-front" &&
    produto.introductoryPriceSubscriptionPeriodIOS === "year" &&
    Number(produto.introductoryPriceNumberOfPeriodsIOS) === 1;
  if (!umAnoAdiantado || !produto.introductoryPriceIOS) return null;

  return {
    preco: produto.introductoryPriceIOS,
    descontoPct: descontoPct(
      Number(produto.introductoryPriceAsAmountIOS),
      Number(produto.price),
    ),
  };
}

// A oferta do 1o ano so vale pra quem nunca assinou nada do grupo. Sem essa
// checagem o paywall mostraria um preco que a folha da App Store nao cobra.
// Na duvida (erro, produto sem grupo), responde que nao tem direito.
async function elegivelOfertaIntrodutoriaIOS(produto) {
  const grupo = produto?.subscriptionGroupIdIOS;
  if (!grupo) return false;
  try {
    return !!(await iap().isEligibleForIntroOfferIOS(grupo));
  } catch {
    return false;
  }
}

// recurrenceMode da Billing Library: 1 = repete ate cancelar (preco cheio),
// 2 = numero fixo de ciclos (oferta).
const RECORRENCIA_INFINITA = 1;
const RECORRENCIA_FINITA = 2;

function fasesAndroid(oferta) {
  return oferta?.pricingPhasesAndroid?.pricingPhaseList ?? [];
}

function planosAndroid(produtos) {
  const produto = produtos.find((p) => p.id === PRODUTO_ANDROID);
  const ofertas = (produto?.subscriptionOffers ?? []).filter(
    (o) => o.offerTokenAndroid,
  );

  // O base plan puro e a oferta sem offerId: a lib (openiap-google) preenche
  // o id com o proprio basePlanId nesse caso.
  const basePlan = (id) =>
    ofertas.find((o) => o.basePlanIdAndroid === id && o.id === id) ?? null;

  const plano = (id) => {
    const base = basePlan(id);
    const fases = fasesAndroid(base);
    const fase = fases[fases.length - 1];
    if (!fase) return null;
    return {
      preco: fase.formattedPrice,
      ofertaPrimeiroAno: null,
      compra: {
        sku: PRODUTO_ANDROID,
        offerToken: base.offerTokenAndroid,
        basePlanId: id,
      },
    };
  };

  const mensal = plano(BASE_PLAN_MENSAL);
  const anual = plano(BASE_PLAN_ANUAL);

  // No Android nao existe checagem de elegibilidade separada: o Google so
  // devolve a oferta "primeiro-ano" pra quem tem direito a ela.
  const oferta = ofertas.find(
    (o) => o.basePlanIdAndroid === BASE_PLAN_ANUAL && o.id === OFERTA_PRIMEIRO_ANO,
  );
  const fases = fasesAndroid(oferta);
  const primeiroAno = fases.find(
    (f) =>
      f.recurrenceMode === RECORRENCIA_FINITA &&
      f.billingPeriod === "P1Y" &&
      Number(f.billingCycleCount) === 1,
  );
  const cheio = fases.find((f) => f.recurrenceMode === RECORRENCIA_INFINITA);
  if (anual && primeiroAno && cheio) {
    anual.ofertaPrimeiroAno = {
      preco: primeiroAno.formattedPrice,
      descontoPct: descontoPct(
        Number(primeiroAno.priceAmountMicros),
        Number(cheio.priceAmountMicros),
      ),
    };
    anual.compra = { ...anual.compra, offerToken: oferta.offerTokenAndroid };
  }

  return { mensal, anual };
}

// ---------------------------------------------------------------------------
// Compras
// ---------------------------------------------------------------------------

// Identidade da conta que a loja devolve na compra: o obfuscatedAccountId
// (Android) / appAccountToken (iOS) passado no pedido. null = compra sem
// identificador (anterior a Etapa 3.1).
export function identidadeDaCompra(compra) {
  const valor = ehAndroid() ? compra?.obfuscatedAccountIdAndroid : compra?.appAccountToken;
  return typeof valor === "string" && valor.length ? valor : null;
}

// Chave da transacao para deduplicacao. Android: o purchaseToken completo
// (sensivel a maiusculas). iOS: o transactionId da transacao (nao o
// originalTransactionId, que e o mesmo em todas as renovacoes).
export function chaveDaTransacao(compra) {
  if (ehAndroid()) {
    const token = compra?.purchaseToken;
    return typeof token === "string" && token ? `android:${token}` : null;
  }
  const id = compra?.transactionId || compra?.id;
  return id ? `ios:${String(id)}` : null;
}

// No Android a compra pode chegar ainda sem pagamento (boleto, por exemplo).
// Ela nao pode ser validada nem confirmada antes de virar "purchased": o
// Google entrega de novo quando o pagamento cair.
export function compraPendente(compra) {
  return ehAndroid() && compra?.purchaseState === "pending";
}

export function compraDoLingueto(compra) {
  return produtosDaPlataforma().includes(compra?.productId);
}

// Pedido de compra no formato do expo-iap 5.6.3 (RequestSubscriptionAndroidProps
// / RequestSubscriptionIosProps). `identificador` e o UUID da conta devolvido
// pelo backend; a loja o devolve na compra e o backend confere.
export function pedidoDeCompra({ sku, offerToken }, identificador) {
  if (ehAndroid()) {
    return {
      google: {
        skus: [sku],
        subscriptionOffers: [{ sku, offerToken }],
        obfuscatedAccountId: identificador,
      },
    };
  }
  return { apple: { sku, appAccountToken: identificador } };
}

// Abre a folha da loja. O resultado oficial chega pelo purchaseUpdatedListener;
// o retorno (lista, possivelmente vazia) so adianta o que ja estiver pronto.
// Verificado no expo-iap 5.6.3: no iOS, "Pedir para comprar"/pendente volta
// vazio e a transacao chega depois pelo listener; no Android a lista vem da
// Billing Library. Retorno vazio NAO significa que nada vai chegar.
export async function solicitarCompra(compra, identificador) {
  const lib = iap();
  if (!compra?.sku || (ehAndroid() && !compra.offerToken)) {
    throw new CompraError(
      `Não foi possível concluir a compra ${LOJA.na}. Tente novamente.`,
      "loja",
    );
  }
  try {
    const retorno = await lib.requestPurchase({
      request: pedidoDeCompra(compra, identificador),
      type: "subs",
    });
    if (Array.isArray(retorno)) return retorno.filter(Boolean);
    return retorno ? [retorno] : [];
  } catch (error) {
    throw paraCompraError(error);
  }
}

// Registra os observadores da loja. Devolve a funcao que os remove.
export function registrarObservadores({ aoComprar, aoFalhar }) {
  const lib = iap();
  const escutaCompra = lib.purchaseUpdatedListener(aoComprar);
  const escutaErro = lib.purchaseErrorListener((error) => aoFalhar(paraCompraError(error)));
  let removido = false;
  return () => {
    if (removido) return;
    removido = true;
    escutaCompra?.remove?.();
    escutaErro?.remove?.();
  };
}

// Compras do Lingueto que a loja conhece na conta do aparelho (Apple ID ou
// conta do Google), da mais recente pra mais antiga. Com `sincronizar`, forca
// uma sincronizacao com a loja antes (usado no "Restaurar compras"; no iOS
// pode pedir login do Apple ID). No expo-iap 5.6.3 essa sincronizacao chama
// getAvailablePurchases com alsoPublishToEventListenerIOS=false, entao nao
// reemite as compras no listener; a deduplicacao do processador cobre o
// caso de o StoreKit reentregar uma transacao nao finalizada ao mesmo tempo.
export async function buscarComprasDaLoja({ sincronizar = false } = {}) {
  const lib = iap();
  await conectar();
  try {
    if (sincronizar) await lib.restorePurchases();
    const compras = await lib.getAvailablePurchases(
      ehAndroid() ? undefined : { onlyIncludeActiveItemsIOS: true },
    );
    return (compras ?? [])
      .filter(compraDoLingueto)
      .sort((a, b) => (b.transactionDate ?? 0) - (a.transactionDate ?? 0));
  } catch (error) {
    throw paraCompraError(error);
  }
}

// iOS: finaliza a transacao depois que o backend a registrou. No Android
// quem confirma (acknowledge) e o backend; o app nao chama isto la.
export async function finalizarTransacaoIOS(compra) {
  if (ehAndroid()) return;
  await iap().finishTransaction({ purchase: compra, isConsumable: false });
}

// Tela de assinaturas da loja onde a pessoa assinou (`plataforma`, de
// assinatura_loja no /assinaturas/minha), que pode nao ser a do aparelho. Nenhuma das lojas deixa
// o app cancelar a assinatura por conta propria. Antes de chamar, conferir
// podeAbrirGerenciamento: assinatura da App Store nao abre no Android.
export async function abrirGerenciarAssinaturas(plataforma = Platform.OS) {
  if (plataforma === "android") {
    // Fora do Android (assinou no Google Play, esta no iPhone), o link abre a
    // pagina de assinaturas do Google Play no navegador.
    if (ANDROID) {
      try {
        await iap().deepLinkToSubscriptions({
          skuAndroid: PRODUTO_ANDROID,
          packageNameAndroid: PACOTE_ANDROID,
        });
        return;
      } catch (erroLib) {
        if (__DEV__) console.warn("[iap] deep link da lib falhou, abrindo o link do Google Play:", erroLib);
      }
    }
    try {
      await Linking.openURL(URL_ASSINATURAS_GOOGLE_PLAY);
    } catch (error) {
      throw paraCompraError(error);
    }
    return;
  }

  if (!podeAbrirGerenciamento(plataforma)) {
    throw new CompraError(
      `Essa assinatura só pode ser gerenciada ${LOJAS.ios.na}, num iPhone ou iPad.`,
      "indisponivel",
    );
  }

  // iOS: a folha nativa do StoreKit mostra a conta que fez a compra
  // (inclusive a do sandbox); o link da App Store fica de plano B porque
  // sempre abre a Conta Apple principal do aparelho.
  try {
    await iap().showManageSubscriptionsIOS();
  } catch (erroFolha) {
    if (__DEV__) console.warn("[iap] folha de assinaturas falhou, abrindo a App Store:", erroFolha);
    try {
      await iap().deepLinkToSubscriptions();
    } catch (error) {
      throw paraCompraError(error);
    }
  }
}

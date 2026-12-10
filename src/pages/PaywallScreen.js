import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import { MODO_SANDBOX_COMPRAS } from "../services/assinaturas";
import { CompraError, tituloDoErro } from "../services/errosCompra";
import { mensagemCompraRegistrada, mensagemRestauracaoComAcesso } from "../services/mensagensCompra";
import { COMPRA_SUPORTADA, LOJA, buscarPlanos, podeAbrirGerenciamento } from "../services/iap";
import { bloqueioNovaAssinatura, textoBloqueioNovaAssinatura } from "../services/acessoPremium";
import { copiarTexto } from "../util/clipboard";
import { useTheme, useThemedStyles } from "../theme";

// No modo sandbox (teste local) a loja nao e consultada: o preco mostrado e o
// de referencia e a assinatura vai direto pro backend.
const PRECO_DA_LOJA = COMPRA_SUPORTADA && !MODO_SANDBOX_COMPRAS;

// Paleta local da tela, derivada do tema ativo.
const paywallColors = (CORES) => ({
  blue: CORES.mode === "dark" ? "#6E82FF" : "#3d70b2",
  mint: CORES.SECONDARY,
  white: CORES.SURFACE,
  onAccent: CORES.ON_ACCENT,
  ink: CORES.TEXT,
  greyText: CORES.TEXT_MUTED,
  greyBorder: CORES.BORDER,
  greyBg: CORES.SURFACE_ALT,
  mintDark: "#0f3d2e",
});

const RAW_PLANS = {
  free: {
    key: "free",
    name: "Free",
    tagline: "Comece com o básico",
    monthly: { now: 0, was: null },
    yearly: { now: 0, was: null },
    features: [
      { label: "Acesso limitado às aulas", ok: false },
      { label: "Sem acesso aos cursos completos", ok: false },
    ],
  },
  premium: {
    key: "premium",
    name: "Premium",
    tagline: "Acesso completo",
    monthly: { now: 14.9, was: null },
    yearly: { now: 89.9, was: 200 },
    recommended: true,
    features: [
      { label: "Acesso completo a todas as aulas", ok: true },
      { label: "Todos os cursos e níveis liberados", ok: true },
    ],
  },
};

const PLAN_ORDER = ["free", "premium"];

// Mesmos precos de referencia (sem loja) para quem mostra o Premium fora do
// paywall, como o pop-up do Feedback instantaneo (Pronunciation Lab).
export const PRECO_REFERENCIA_PREMIUM = {
  mensal: fmt(RAW_PLANS.premium.monthly.now),
  anual: fmt(RAW_PLANS.premium.yearly.now),
};

function fmt(n) {
  return "R$ " + n.toFixed(2).replace(".", ",");
}

// Precos fixos acima (RAW_PLANS) so aparecem onde nao ha loja (web). No
// iPhone e no Android o preco vem sempre do catalogo da loja.
function precoDeReferencia(price, isYearly) {
  if (price.now === 0) {
    return {
      priceNow: "R$ 0",
      priceWas: "",
      priceSubnote: "para sempre",
      discountPct: null,
    };
  }
  if (!isYearly) {
    return {
      priceNow: fmt(price.now) + "/mês",
      priceWas: "",
      priceSubnote: "cobrado mensalmente",
      discountPct: null,
    };
  }
  return {
    priceNow: fmt(price.now),
    priceWas: price.was ? fmt(price.was) : "",
    priceSubnote: price.was
      ? `no 1º ano · depois ${fmt(price.was)}/ano`
      : "cobrado anualmente",
    discountPct: price.was
      ? Math.round((1 - price.now / price.was) * 100)
      : null,
  };
}

function precoDaLoja(catalogo, isYearly) {
  if (catalogo.status === "carregando") {
    return {
      priceNow: "…",
      priceWas: "",
      priceSubnote: `buscando preço ${LOJA.na}`,
      discountPct: null,
    };
  }
  const plano = catalogo.planos[isYearly ? "anual" : "mensal"];
  if (!plano) {
    return {
      priceNow: "—",
      priceWas: "",
      priceSubnote: "preço indisponível no momento",
      discountPct: null,
    };
  }
  if (!isYearly) {
    return {
      priceNow: `${plano.preco}/mês`,
      priceWas: "",
      priceSubnote: "cobrado mensalmente",
      discountPct: null,
    };
  }
  const oferta = plano.ofertaPrimeiroAno;
  if (!oferta) {
    return {
      priceNow: plano.preco,
      priceWas: "",
      priceSubnote: "cobrado anualmente",
      discountPct: null,
    };
  }
  return {
    priceNow: oferta.preco,
    priceWas: plano.preco,
    priceSubnote: `no 1º ano · depois ${plano.preco}/ano`,
    discountPct: oferta.descontoPct,
  };
}

function precoDoPlano(plan, isYearly, catalogo) {
  if (plan.key === "premium" && PRECO_DA_LOJA)
    return precoDaLoja(catalogo, isYearly);
  return precoDeReferencia(isYearly ? plan.yearly : plan.monthly, isYearly);
}

const CATALOGO_INICIAL = {
  status: "carregando",
  planos: {},
};

// Alerta de um erro de compra/restauracao. Titularidade em revisao com
// protocolo ganha o botao de copiar.
function alertarErroCompra(error, gerenciar) {
  if (!(error instanceof CompraError)) {
    Alert.alert(
      "Não foi possível concluir",
      "Ocorreu um erro inesperado. Tente novamente.",
    );
    return;
  }
  if (error.code === "cancelada") return;
  // Etapa 3.3: pagamento pendente na loja (conferido na hora da compra).
  if (error.code === "pendencia_loja" && gerenciar) {
    Alert.alert(tituloDoErro(error), error.message, [
      { text: "Gerenciar na loja", onPress: gerenciar },
      { text: "OK" },
    ]);
    return;
  }
  if (error.code === "titularidade_em_revisao" && error.protocolo) {
    Alert.alert(tituloDoErro(error), error.message, [
      { text: "Copiar protocolo", onPress: () => copiarTexto(error.protocolo) },
      { text: "OK" },
    ]);
    return;
  }
  Alert.alert(tituloDoErro(error), error.message);
}

// Mensagem depois de uma compra registrada pelo backend. Premium so e
// anunciado quando o /assinaturas/minha confirmou o acesso.
// Textos em services/mensagensCompra.js (Etapa 3.2): acesso completo de
// outra origem nao prova que a assinatura nova esta ativa; Android sem
// confirmacao e pagamento pendente sao ditos explicitamente.
function alertarCompraRegistrada(resultado, fechar) {
  const { titulo, mensagem, fechar: deveFechar } = mensagemCompraRegistrada(resultado, Platform.OS);
  Alert.alert(titulo, mensagem);
  if (deveFechar) fechar();
}

export default function PaywallScreen({ navigation, route }) {
  const CORES = useTheme();
  const COLORS = paywallColors(CORES);
  const styles = useThemedStyles(makeStyles);
  const { user, comprarPremium, restaurarCompras, assinarSandbox, atualizarAcesso, gerenciarAssinatura } = useAuth();
  // Etapa 3.3: pagamento pendente regularizavel na loja -> sem "Assinar"
  // (mesma regra do Perfil e do comprar). Gerenciar e Restaurar continuam.
  // O estado e relido ao abrir a tela e na volta da loja: quando a pendencia
  // sai do /minha, a compra volta a ser oferecida.
  const bloqueio = bloqueioNovaAssinatura(user?.acesso);
  useEffect(() => {
    atualizarAcesso?.({ forcar: true });
  }, [atualizarAcesso]);
  // Trava sincrona da tela: o estado `submitting` so vale no proximo render,
  // e dois toques no mesmo instante passariam pelos dois.
  const ocupadoRef = useRef(false);
  // 'monthly' | 'yearly'; quem abre o paywall pode mandar o plano ja escolhido.
  const [billing, setBilling] = useState(
    route?.params?.billing === "yearly" ? "yearly" : "monthly",
  );
  const [selected, setSelected] = useState("premium");
  const [submitting, setSubmitting] = useState(false);
  const [restaurando, setRestaurando] = useState(false);
  // status: 'carregando' | 'pronto' | 'erro'
  const [catalogo, setCatalogo] = useState(CATALOGO_INICIAL);

  const carregarCatalogo = useCallback(async () => {
    if (!PRECO_DA_LOJA) return;
    setCatalogo(CATALOGO_INICIAL);
    try {
      const planos = await buscarPlanos();
      const completo = !!(planos.mensal && planos.anual);
      setCatalogo({ status: completo ? "pronto" : "erro", planos });
    } catch {
      setCatalogo({ ...CATALOGO_INICIAL, status: "erro" });
    }
  }, []);

  useEffect(() => {
    carregarCatalogo();
  }, [carregarCatalogo]);

  const plans = useMemo(() => {
    const isYearly = billing === "yearly";
    return PLAN_ORDER.map((key) => {
      const p = RAW_PLANS[key];
      return { ...p, ...precoDoPlano(p, isYearly, catalogo) };
    });
  }, [billing, catalogo]);

  const yearlyDiscountPct = precoDoPlano(
    RAW_PLANS.premium,
    true,
    catalogo,
  ).discountPct;

  const selectedPlan = plans.find((p) => p.key === selected);
  const catalogoComErro = PRECO_DA_LOJA && catalogo.status === "erro";
  const aguardandoCatalogo =
    PRECO_DA_LOJA && catalogo.status === "carregando";
  const bloqueado = selected === "premium" && !!bloqueio && !MODO_SANDBOX_COMPRAS;
  let ctaLabel;
  if (selected === "free") ctaLabel = "Continuar com o Free";
  else if (bloqueado) ctaLabel = "Regularizar pagamento pendente";
  else if (catalogoComErro) ctaLabel = "Tentar carregar os preços de novo";
  else if (aguardandoCatalogo) ctaLabel = "Começar agora";
  else ctaLabel = `Começar agora → ${selectedPlan.priceNow}`;

  const ocupado = submitting || restaurando;
  const ctaDisabled = ocupado || (selected === "premium" && aguardandoCatalogo && !bloqueado);

  const handleClose = () => {
    navigation.goBack();
  };

  const gerenciarPendencia = (plataforma) => {
    if (podeAbrirGerenciamento(plataforma)) {
      gerenciarAssinatura(plataforma).catch(() => {
        const { titulo, mensagem } = textoBloqueioNovaAssinatura({ plataforma });
        Alert.alert(titulo, mensagem);
      });
      return;
    }
    const { titulo, mensagem } = textoBloqueioNovaAssinatura({ plataforma });
    Alert.alert(titulo, mensagem);
  };

  const handleSubscribe = async () => {
    if (selected === "free") {
      handleClose();
      return;
    }
    if (ocupadoRef.current || ocupado) return;
    if (bloqueado) {
      gerenciarPendencia(bloqueio.plataforma);
      return;
    }
    if (MODO_SANDBOX_COMPRAS) {
      await handleSubscribeSandbox();
      return;
    }
    if (!COMPRA_SUPORTADA) {
      Alert.alert(
        "Assinatura indisponível",
        "O Premium só pode ser assinado pelo app no iPhone ou no Android.",
      );
      return;
    }
    if (catalogoComErro) {
      carregarCatalogo();
      return;
    }
    const plano = catalogo.planos[billing === "yearly" ? "anual" : "mensal"];
    if (!plano) return;

    ocupadoRef.current = true;
    setSubmitting(true);
    try {
      // Sessao -> identificador da conta -> folha da loja -> validacao no
      // backend -> acesso pelo /assinaturas/minha (services/compras.js).
      const resultado = await comprarPremium(plano.compra);
      alertarCompraRegistrada(resultado, handleClose);
    } catch (error) {
      // O comprar confere a pendencia de novo com o /minha atual.
      alertarErroCompra(error, () => gerenciarPendencia(error.plataformaLoja ?? Platform.OS));
    } finally {
      ocupadoRef.current = false;
      setSubmitting(false);
    }
  };

  // Teste local: pula a loja e pede pro backend (MODO_SANDBOX_COMPRAS=true)
  // gravar uma assinatura de teste.
  const handleSubscribeSandbox = async () => {
    ocupadoRef.current = true;
    setSubmitting(true);
    try {
      const { acessoCompleto } = await assinarSandbox();
      if (acessoCompleto) {
        Alert.alert(
          "Assinatura de teste ativa",
          "Modo sandbox: o Premium foi liberado sem passar pela loja.",
        );
        handleClose();
      } else {
        Alert.alert(
          "Sandbox sem acesso",
          "O backend aceitou a compra de teste, mas não liberou o Premium.",
        );
      }
    } catch (error) {
      Alert.alert(
        "Não foi possível assinar (sandbox)",
        `${error.message}\n\nConfira se a API local está rodando com MODO_SANDBOX_COMPRAS=true.`,
      );
    } finally {
      ocupadoRef.current = false;
      setSubmitting(false);
    }
  };

  const handleRestore = async () => {
    if (ocupadoRef.current || ocupado) return;
    ocupadoRef.current = true;
    setRestaurando(true);
    try {
      const r = await restaurarCompras();
      if (!r.encontradas) {
        Alert.alert(
          "Nenhuma assinatura encontrada",
          r.pendentes
            ? `Há uma compra aguardando a aprovação do pagamento ${LOJA.na}. Quando ela for aprovada, abra o Lingueto nesta conta.`
            : `Não encontramos uma assinatura ativa do Lingueto ${LOJA.nestaConta}.`,
        );
      } else if (r.acessoCompleto && r.recusas.length) {
        // Acesso de outra origem nao esconde uma compra recusada/em revisao.
        alertarErroCompra(r.recusas[0]);
      } else if (r.acessoCompleto) {
        const { titulo, mensagem } = mensagemRestauracaoComAcesso(r, Platform.OS);
        Alert.alert(titulo, mensagem);
        handleClose();
      } else if (r.recusas.length) {
        // Recusa do backend (revisao com protocolo, compra de teste...).
        alertarErroCompra(r.recusas[0]);
      } else if (r.outraConta && !r.registradas) {
        Alert.alert(
          "Assinatura de outra conta",
          `A assinatura encontrada ${LOJA.nestaConta} pertence a outra conta do Lingueto. Entre na conta usada na compra para ter acesso.`,
        );
      } else if (r.temporarias.length) {
        alertarErroCompra(r.temporarias[0]);
      } else if (!r.acessoConfirmado && r.erroAcesso) {
        alertarErroCompra(r.erroAcesso);
      } else if (!r.registradas) {
        Alert.alert(
          "Nenhuma assinatura encontrada",
          `Não encontramos uma assinatura ativa desta conta do Lingueto ${LOJA.nestaConta}.`,
        );
      } else {
        Alert.alert(
          "Assinatura inativa",
          "Encontramos sua assinatura, mas ela não está mais ativa. Você pode assinar de novo abaixo.",
        );
      }
    } catch (error) {
      alertarErroCompra(error);
    } finally {
      ocupadoRef.current = false;
      setRestaurando(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.closeRow}>
          <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
            <Text style={styles.closeBtnText}>✕</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Desbloqueie sua fluência</Text>
          <Text style={styles.subtitle}>
            Vá mais longe no inglês — acesso completo a todos os cursos, níveis
            e aulas.
          </Text>
        </View>

        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tab, billing === "monthly" && styles.tabActive]}
            onPress={() => setBilling("monthly")}
          >
            <Text
              style={[
                styles.tabText,
                billing === "monthly" && styles.tabTextActive,
              ]}
            >
              Mensal
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, billing === "yearly" && styles.tabActive]}
            onPress={() => setBilling("yearly")}
          >
            <Text
              style={[
                styles.tabText,
                billing === "yearly" && styles.tabTextActive,
              ]}
            >
              Anual
            </Text>
            {yearlyDiscountPct ? (
              <View style={styles.yearlyBadge}>
                <Text style={styles.yearlyBadgeText}>
                  -{yearlyDiscountPct}%
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        </View>

        <View style={styles.plansWrap}>
          {plans.map((plan) => {
            const isSelected = plan.key === selected;
            return (
              <TouchableOpacity
                key={plan.key}
                activeOpacity={0.85}
                onPress={() => setSelected(plan.key)}
                style={[
                  styles.card,
                  {
                    borderColor: isSelected ? COLORS.blue : COLORS.greyBorder,
                    backgroundColor: isSelected
                      ? CORES.EX_BLUE_BG
                      : COLORS.white,
                  },
                  plan.recommended && styles.cardRecommended,
                ]}
              >
                {plan.recommended ? (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularBadgeText}>MAIS POPULAR</Text>
                  </View>
                ) : null}
                {plan.discountPct ? (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountBadgeText}>
                      -{plan.discountPct}%
                    </Text>
                  </View>
                ) : null}

                <View style={styles.cardTopRow}>
                  <View>
                    <Text style={styles.planName}>{plan.name}</Text>
                    <Text style={styles.planTagline}>{plan.tagline}</Text>
                  </View>
                  <View
                    style={[
                      styles.radio,
                      {
                        borderColor: isSelected
                          ? COLORS.blue
                          : CORES.BORDER_STRONG,
                        backgroundColor: isSelected
                          ? COLORS.blue
                          : COLORS.white,
                      },
                    ]}
                  >
                    {isSelected ? <View style={styles.radioDot} /> : null}
                  </View>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceNow}>{plan.priceNow}</Text>
                  {plan.priceWas ? (
                    <Text style={styles.priceWas}>{plan.priceWas}</Text>
                  ) : null}
                </View>
                <Text style={styles.priceSubnote}>{plan.priceSubnote}</Text>

                <View style={styles.featuresWrap}>
                  {plan.features.map((feat, i) => (
                    <View key={i} style={styles.featureRow}>
                      <View
                        style={[
                          styles.featureIcon,
                          {
                            backgroundColor: feat.ok
                              ? COLORS.mint
                              : CORES.TRACK,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.featureIconText,
                            {
                              color: feat.ok
                                ? COLORS.mintDark
                                : CORES.TEXT_MUTED,
                            },
                          ]}
                        >
                          {feat.ok ? "✓" : "✕"}
                        </Text>
                      </View>
                      <Text
                        style={[
                          styles.featureLabel,
                          { color: feat.ok ? COLORS.ink : COLORS.greyText },
                        ]}
                      >
                        {feat.label}
                      </Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.ctaWrap}>
          <TouchableOpacity
            style={[styles.ctaBtn, ctaDisabled && styles.ctaBtnDisabled]}
            activeOpacity={0.9}
            onPress={handleSubscribe}
            disabled={ctaDisabled}
          >
            {submitting || (selected === "premium" && aguardandoCatalogo && !bloqueado) ? (
              <ActivityIndicator color={COLORS.onAccent} />
            ) : (
              <Text style={styles.ctaText}>{ctaLabel}</Text>
            )}
          </TouchableOpacity>
          {bloqueado ? (
            <Text style={styles.avisoPendencia}>
              {textoBloqueioNovaAssinatura(bloqueio).mensagem}
            </Text>
          ) : null}
          <Text style={styles.disclaimer}>
            Cancele quando quiser. Renovação automática até o cancelamento.
          </Text>
          {/* Deixa explicito, antes da compra, que quem cobra, renova e cancela
              e a loja — inclusive depois de trocar de aparelho. */}
          <Text style={styles.disclaimer}>
            {COMPRA_SUPORTADA
              ? `Para mais detalhes, acesse suas assinaturas ${LOJA.na}. Trocou de aparelho? Entre com ${LOJA.mesmaConta} e toque em "Restaurar compras".`
              : "Detalhes da assinatura pela loja do seu aparelho (App Store ou Google Play)."}
          </Text>
          {COMPRA_SUPORTADA ? (
            <TouchableOpacity
              style={styles.restoreBtn}
              onPress={handleRestore}
              disabled={ocupado}
            >
              {restaurando ? (
                <ActivityIndicator color={COLORS.blue} />
              ) : (
                <Text style={styles.restoreText}>Restaurar compras</Text>
              )}
            </TouchableOpacity>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const makeStyles = (CORES) => {
  const COLORS = paywallColors(CORES);

  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: COLORS.white },
    scroll: { paddingBottom: 24 },
    closeRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
      paddingHorizontal: 16,
      paddingTop: 8,
    },
    closeBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: COLORS.greyBg,
      alignItems: "center",
      justifyContent: "center",
    },
    closeBtnText: { color: CORES.TEXT_MUTED, fontSize: 16, fontWeight: "600" },
    header: { paddingHorizontal: 24, alignItems: "center", marginTop: 4 },
    title: {
      fontSize: 24,
      fontWeight: "800",
      color: COLORS.ink,
      textAlign: "center",
    },
    subtitle: {
      fontSize: 14,
      color: CORES.TEXT_MUTED,
      textAlign: "center",
      marginTop: 6,
      lineHeight: 19,
    },
    tabBar: {
      flexDirection: "row",
      backgroundColor: COLORS.greyBg,
      borderRadius: 999,
      padding: 4,
      marginHorizontal: 24,
      marginTop: 18,
      marginBottom: 4,
    },
    tab: {
      flex: 1,
      alignItems: "center",
      paddingVertical: 9,
      borderRadius: 999,
    },
    tabActive: {
      backgroundColor: COLORS.white,
      shadowColor: CORES.SHADOW,
      shadowOpacity: 0.08,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 1 },
      elevation: 2,
    },
    tabText: { fontSize: 13, fontWeight: "700", color: CORES.TEXT_MUTED },
    tabTextActive: { color: COLORS.ink },
    yearlyBadge: {
      position: "absolute",
      top: -9,
      right: 6,
      backgroundColor: COLORS.mint,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 8,
    },
    yearlyBadgeText: { fontSize: 9, fontWeight: "800", color: COLORS.mintDark },
    plansWrap: { paddingHorizontal: 20, paddingTop: 16, gap: 12 },
    card: {
      borderRadius: 18,
      padding: 16,
      borderWidth: 2,
      position: "relative",
      marginTop: 12,
    },
    cardRecommended: {
      shadowColor: COLORS.blue,
      shadowOpacity: 0.2,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 4,
    },
    popularBadge: {
      position: "absolute",
      top: -11,
      left: 16,
      backgroundColor: COLORS.blue,
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderRadius: 8,
    },
    popularBadgeText: {
      color: COLORS.onAccent,
      fontSize: 10,
      fontWeight: "800",
      letterSpacing: 0.5,
    },
    discountBadge: {
      position: "absolute",
      top: -11,
      right: 16,
      backgroundColor: COLORS.mint,
      paddingHorizontal: 9,
      paddingVertical: 3,
      borderRadius: 8,
    },
    discountBadgeText: {
      color: COLORS.mintDark,
      fontSize: 10,
      fontWeight: "800",
    },
    cardTopRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    planName: { fontSize: 17, fontWeight: "700", color: COLORS.ink },
    planTagline: { fontSize: 12, color: CORES.TEXT_MUTED, marginTop: 2 },
    radio: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      alignItems: "center",
      justifyContent: "center",
    },
    radioDot: {
      width: 9,
      height: 9,
      borderRadius: 4.5,
      backgroundColor: COLORS.onAccent,
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      marginTop: 12,
      gap: 8,
    },
    priceNow: { fontSize: 24, fontWeight: "800", color: COLORS.ink },
    priceWas: {
      fontSize: 13,
      color: CORES.TEXT_FAINT,
      textDecorationLine: "line-through",
      marginBottom: 2,
    },
    priceSubnote: { fontSize: 11, color: CORES.TEXT_FAINT, marginTop: 1 },
    featuresWrap: { marginTop: 12, gap: 16 },
    featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
    featureIcon: {
      width: 16,
      height: 16,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 1,
    },
    featureIconText: { fontSize: 9, fontWeight: "800" },
    featureLabel: { fontSize: 12.5, lineHeight: 17, flex: 1 },
    ctaWrap: { paddingHorizontal: 20, paddingTop: 14 },
    ctaBtn: {
      backgroundColor: COLORS.blue,
      paddingVertical: 16,
      borderRadius: 14,
      alignItems: "center",
      shadowColor: COLORS.blue,
      shadowOpacity: 0.35,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 8 },
      elevation: 4,
    },
    ctaBtnDisabled: { opacity: 0.7 },
    ctaText: { color: COLORS.onAccent, fontWeight: "700", fontSize: 16 },
    disclaimer: {
      textAlign: "center",
      fontSize: 11,
      color: CORES.TEXT_FAINT,
      marginTop: 10,
    },
    restoreBtn: {
      alignSelf: "center",
      marginTop: 8,
      paddingVertical: 8,
      paddingHorizontal: 12,
    },
    restoreText: { fontSize: 13, fontWeight: "700", color: COLORS.blue },
    avisoPendencia: {
      textAlign: "center",
      fontSize: 13,
      color: COLORS.ink,
      marginTop: 10,
    },
  });
};

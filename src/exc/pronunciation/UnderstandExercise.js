import React, { useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { hasMouthDiagram, MouthDiagram } from "./MouthDiagram";
import { frameStyles, PronunciationFrame, Tip } from "./Frame";
import { neutralAttempt } from "./scoring";
import { colors, fonts } from "./theme";

/*
  Etapa 2 do Pronunciation Lab (Exercise35): ilustracao da boca, os passos em
  portugues e a dica (botao da lampada). Sem pergunta.

  activity: { stage, lessonTag, mouth?, caption, steps: [texto], tip }
  mouth: qual desenho da boca (ver mouths.js). Sem o campo = "th" (Pron01);
  null ou desconhecido = sem desenho (a legenda aparece sozinha, se houver).
*/
export function UnderstandExercise({ activity, next, onAttempt, userXp = 0, comboSession }) {
  const scrollRef = useRef(null);
  const [tip, setTip] = useState(false);
  const doneRef = useRef(false);
  const mouth = activity.mouth === undefined ? "th" : activity.mouth;
  const showDiagram = hasMouthDiagram(mouth);

  const advance = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    neutralAttempt(onAttempt);
    next();
  };

  return (
    <PronunciationFrame
      ref={scrollRef}
      stage={activity.stage}
      lessonTag={activity.lessonTag}
      xp={userXp + (comboSession?.gained ?? 0)}
      onCta={advance}
      showTipButton={!!activity.tip}
      tipOn={tip}
      onTip={() => {
        setTip(!tip);
        if (!tip) setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 60);
      }}
    >
      {showDiagram || activity.caption ? (
        <View style={styles.figure}>
          {showDiagram ? <MouthDiagram sound={mouth} /> : null}
          {activity.caption ? (
            <Text style={[styles.caption, !showDiagram && styles.captionAlone]}>{activity.caption}</Text>
          ) : null}
        </View>
      ) : null}
      <Text style={frameStyles.label}>PASSOS</Text>
      <View style={{ gap: 8 }}>
        {activity.steps.map((text, i) => (
          <View key={text} style={styles.step}>
            <Text style={styles.stepLabel}>PASSO {i + 1}</Text>
            <Text style={styles.stepText}>{text}</Text>
          </View>
        ))}
      </View>
      {tip ? <Tip text={activity.tip} /> : null}
    </PronunciationFrame>
  );
}

const styles = StyleSheet.create({
  figure: {
    marginTop: 12,
    paddingTop: 12,
    paddingHorizontal: 10,
    paddingBottom: 10,
    borderRadius: 20,
    backgroundColor: "#131a2b",
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  caption: { marginTop: 6, textAlign: "center", fontFamily: fonts.semibold, fontSize: 12, color: "#7f8aad" },
  captionAlone: { marginTop: 0, paddingVertical: 8, fontSize: 15, lineHeight: 21, color: colors.text },
  step: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  stepLabel: { fontFamily: fonts.extrabold, fontSize: 11, letterSpacing: 0.8, color: colors.blueSoft },
  stepText: { marginTop: 2, fontFamily: fonts.semibold, fontSize: 15, lineHeight: 21, color: colors.text },
});

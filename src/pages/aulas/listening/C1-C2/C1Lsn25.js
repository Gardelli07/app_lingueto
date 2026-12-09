import createLessonScreen from "../../LessonScreen";

// Debates & opinions (C1-C2), aula 5 (Review of the set). Set 5 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Elena mudou de opinião?",
          lines: [
            { who: "Dan", speaker: 0, text: "Last year you were against remote work." },
            { who: "Elena", speaker: 1, text: "I was, until I saw our team's output actually go up." },
            { who: "Dan", speaker: 0, text: "So data changed your mind." },
            { who: "Elena", speaker: 1, text: "As it should." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn25S1.mp3"),
          options: [
            "Her team's output went up.",
            "Her boss told her to.",
            "She moved house.",
            "Dan convinced her.",
          ],
          correctAnswer: "Her team's output went up.",
          hint: "Until I saw...",
          explanation: "Isso! A **produtividade da equipe subiu**.",
          correction: "A resposta é **Her team's output went up.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That's a slippery slope.",
          transcript: "That's a **slippery** slope.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn25S2.mp3"),
          options: ["sleepy", "slippery", "slipper"],
          correctAnswer: "slippery",
          hint: "Slippery slope = ladeira escorregadia.",
          explanation: "**Slippery slope** = efeito bola de neve.",
          correction: "You heard: “That's a **slippery** slope.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Dan",
          say: "Devil's advocate here, but what if you're wrong?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn25S3.mp3"),
          options: [
            "The devil is wrong.",
            "Then I'll update my view. That's the point.",
            "I'm an advocate.",
            "Here?",
          ],
          correctAnswer: "Then I'll update my view. That's the point.",
          hint: "Devil's advocate = advogado do diabo.",
          explanation: "Mostrar abertura é maduro.",
          correction: "The best reply is **“Then I'll update my view. That's the point.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I would have said the same thing.",
          real: "I woulda said the same thing.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn25S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn25S4R.mp3"),
          options: [
            "I would say the same thing.",
            "I could have said the same thing.",
            "I would have said the same thing.",
            "I would have said something.",
          ],
          correctAnswer: "I would have said the same thing.",
          reductions: [["would have", "woulda"]],
          hint: "Woulda.",
          explanation: "Muito bem!",
          correction: "You heard: **“I would have said the same thing.”**",
        },
      ],
    },
  },
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "Let's not split hairs.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn25S5.mp3"),
          options: [
            "Let's not split chairs.",
            "Let's not spit hairs.",
            "Let's not split here.",
            "Let's not split hairs.",
          ],
          correctAnswer: "Let's not split hairs.",
          hint: "Split hairs = ser detalhista demais.",
          explanation: "**Split hairs** = discutir detalhes irrelevantes.",
          correction: "You heard: **“Let's not split hairs.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Qual é o clima da conversa?",
          lines: [
            { who: "Elena", speaker: 0, text: "You always do this. You twist my words." },
            { who: "Dan", speaker: 1, text: "I'm not twisting anything." },
            { who: "Elena", speaker: 0, text: "Forget it." },
            { who: "Dan", speaker: 1, text: "Fine." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn25S6.mp3"),
          options: [
            "Friendly and relaxed.",
            "Romantic.",
            "Tense, the argument turned personal.",
            "Professional and calm.",
          ],
          correctAnswer: "Tense, the argument turned personal.",
          hint: "Twist my words e Forget it.",
          explanation: "Isso! **Tenso**: a discussão ficou pessoal.",
          correction: "A resposta é **Tense, the argument turned personal.**",
        },
      ],
    },
  },
  {
    key: "lesson-finish",
    type: "finish",
  },
];

export default createLessonScreen(LESSON_SLIDES, {
  storageKey: "@curso_progress_listening_A0-A1",
  nextRouteName: "Listening",
  screenName: "ListeningA0A1LessonScreen",
});

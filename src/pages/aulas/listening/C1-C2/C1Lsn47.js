import createLessonScreen from "../../LessonScreen";

// Medical conversations (C1-C2), aula 2 (Explaining test results). Set 10 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que é a conversa?",
          lines: [
            { who: "Doctor", speaker: 0, text: "Your cholesterol is a bit high, but your other results are normal." },
            { who: "Vera", speaker: 1, text: "How high?" },
            { who: "Doctor", speaker: 0, text: "Two-forty. We'd like it under two hundred." },
            { who: "Vera", speaker: 1, text: "Do I need medication?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn47S1.mp3"),
          options: [
            "A broken bone.",
            "A surgery date.",
            "An insurance claim.",
            "Blood test results.",
          ],
          correctAnswer: "Blood test results.",
          hint: "Cholesterol e results.",
          explanation: "Isso! **Resultados de exame de sangue**.",
          correction: "A resposta é **Blood test results.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o nível de colesterol da Vera?",
          lines: [
            { who: "Doctor", speaker: 0, text: "Your cholesterol is a bit high, but your other results are normal." },
            { who: "Vera", speaker: 1, text: "How high?" },
            { who: "Doctor", speaker: 0, text: "Two-forty. We'd like it under two hundred." },
            { who: "Vera", speaker: 1, text: "Do I need medication?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn47S2.mp3"),
          options: ["240.", "200.", "214.", "400."],
          correctAnswer: "240.",
          hint: "Ouça Two-forty.",
          explanation: "Isso! **240**.",
          correction: "A resposta é **240.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a meta?",
          lines: [
            { who: "Doctor", speaker: 0, text: "Your cholesterol is a bit high, but your other results are normal." },
            { who: "Vera", speaker: 1, text: "How high?" },
            { who: "Doctor", speaker: 0, text: "Two-forty. We'd like it under two hundred." },
            { who: "Vera", speaker: 1, text: "Do I need medication?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn47S3.mp3"),
          options: ["Under 240.", "Over 200.", "Exactly 100.", "Under 200."],
          correctAnswer: "Under 200.",
          hint: "We'd like it under...",
          explanation: "Isso! **Abaixo de 200**.",
          correction: "A resposta é **Under 200.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Doctor",
          say: "Let's try lifestyle changes for three months first.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn47S4.mp3"),
          options: [
            "Lifestyle is life.",
            "Three months is long.",
            "Makes sense. What would you suggest specifically?",
            "I'll try medication.",
          ],
          correctAnswer: "Makes sense. What would you suggest specifically?",
          hint: "O médico propõe mudanças de hábito.",
          explanation: "Pedir orientação específica é proativo.",
          correction: "The best reply is **“Makes sense. What would you suggest specifically?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Your results are within the normal range.",
          transcript: "Your results are within the normal **range**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn47S5.mp3"),
          options: ["range", "rage", "rang"],
          correctAnswer: "range",
          hint: "Range = faixa.",
          explanation: "**Within the normal range** = dentro da faixa normal.",
          correction: "You heard: “Your results are within the normal **range**.”",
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
          say: "There's nothing to worry about.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn47S6.mp3"),
          options: [
            "There's nothing to worry about.",
            "There's something to worry about.",
            "There was nothing to worry about.",
            "There's nothing to hurry about.",
          ],
          correctAnswer: "There's nothing to worry about.",
          hint: "Ouça nothing e worry.",
          explanation: "**Nothing to worry about** = nada com que se preocupar.",
          correction: "You heard: **“There's nothing to worry about.”**",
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

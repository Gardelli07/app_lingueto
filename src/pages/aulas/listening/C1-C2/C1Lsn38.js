import createLessonScreen from "../../LessonScreen";

// Presenting & pitching (C1-C2), aula 3 (Market figures). Set 8 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The market is worth eighty billion.",
          transcript: "The market is worth eighty **billion**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn38S1.mp3"),
          options: ["million", "billion", "brilliant"],
          correctAnswer: "billion",
          hint: "É uma ordem de grandeza.",
          explanation: "**Eighty billion** = 80 bilhões.",
          correction: "You heard: “The market is worth eighty **billion**.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We grew three hundred percent last year.",
          transcript: "We grew three **hundred** percent last year.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn38S2.mp3"),
          options: ["hundred", "hungry", "hunter"],
          correctAnswer: "hundred",
          hint: "Parte do número.",
          explanation: "**Three hundred percent** = 300%.",
          correction: "You heard: “We grew three **hundred** percent last year.”",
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
          say: "Our burn rate is a hundred and twenty K a month.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn38S3.mp3"),
          options: [
            "Our burn rate is a hundred and twenty K a year.",
            "Our burn rate is a hundred and twelve K a month.",
            "Our earn rate is a hundred and twenty K a month.",
            "Our burn rate is a hundred and twenty K a month.",
          ],
          correctAnswer: "Our burn rate is a hundred and twenty K a month.",
          hint: "Burn rate = gasto mensal.",
          explanation: "**Burn rate** = queima de caixa.",
          correction: "You heard: **“Our burn rate is a hundred and twenty K a month.”**",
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
          say: "We have eighteen months of runway.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn38S4.mp3"),
          options: [
            "We have eight months of runway.",
            "We have eighteen months of runaway.",
            "We had eighteen months of runway.",
            "We have eighteen months of runway.",
          ],
          correctAnswer: "We have eighteen months of runway.",
          hint: "Runway = fôlego financeiro.",
          explanation: "**Runway** = tempo até o dinheiro acabar.",
          correction: "You heard: **“We have eighteen months of runway.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto a startup quer captar e por qual participação?",
          lines: [
            { who: "Founder", speaker: 0, text: "We're raising one point five million." },
            { who: "Investor", speaker: 1, text: "For what equity?" },
            { who: "Founder", speaker: 0, text: "Twelve percent." },
            { who: "Investor", speaker: 1, text: "So a twelve-point-five million valuation." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn38S5.mp3"),
          options: ["$12M for 1.5%.", "$1.5M for 20%.", "$1.5M for 12%.", "$15M for 12%."],
          correctAnswer: "$1.5M for 12%.",
          hint: "Ouça os dois números.",
          explanation: "Isso! **1,5 milhão por 12%**.",
          correction: "A resposta é **$1.5M for 12%.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Investor",
          say: "How did you arrive at that valuation?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn38S6.mp3"),
          options: [
            "By car.",
            "Comparable deals in our sector, plus our growth rate.",
            "I arrived yesterday.",
            "Valuation is value.",
          ],
          correctAnswer: "Comparable deals in our sector, plus our growth rate.",
          hint: "Ele questiona a avaliação.",
          explanation: "Justificar com dados é a resposta certa.",
          correction: "The best reply is **“Comparable deals in our sector, plus our growth rate.”**",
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

import createLessonScreen from "../../LessonScreen";

// Non-defining relative clauses (B1-B2), aula 5 (Which = and this): referir-se à frase inteira.
// Set 25 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**, which pode se referir à frase inteira (= e isso)**: He didn't call, which was strange. (O fato de ele não ligar foi estranho.)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He didn't call, ",
          after: " was strange.",
          options: ["that", "what", "which"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! A frase toda → , which.",
          correction: "Quase! A frase toda → , **which**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It rained all week, ",
          after: " ruined our holiday.",
          options: ["which", "who", "that"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! → which.",
          correction: "Quase! → **which**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She passed the exam, ",
          after: " made her parents very happy.",
          answer: "which",
          hint: HINT,
          explanation: "Isso! → which.",
          correction: "A resposta é **which**. → which.",
        },
      ],
    },
  },
  {
    component: "Exercise26",
    activity: {
      questions: [
        {
          pairs: [
            ["He was late,", "which annoyed the boss."],
            ["The hotel had a pool,", "which was great for the kids."],
            ["She didn't say goodbye,", "which was rude."],
            ["We got free tickets,", "which was lucky."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Which = e isso.",
          correction: "Esse par não combina. He was late, = which annoyed the boss. · The hotel had a pool, = which was great for the kids. · She didn't say goodbye, = which was rude. · We got free tickets, = which was lucky..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The flight was cancelled, which meant we stayed another night.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm283S5.mp3"),
          options: [
            "The flight was delayed, which meant we stayed another night.",
            "The flight was cancelled, which meant we stayed another week.",
            "The flight was cancelled, which meant we stayed another night.",
          ],
          correctAnswer: "The flight was cancelled, which meant we stayed another night.",
          hint: "Escute cancelled / delayed e night / week.",
          explanation: "Ótimo ouvido! “The flight was cancelled, which meant we stayed another night.”",
          correction: "A frase é **The flight was cancelled, which meant we stayed another night.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele chegou cedo, o que foi uma surpresa.",
          answer: ["He", "arrived", "early,", "which", "was", "a", "surprise"],
          bank: [
            "He",
            "arrived",
            "early,",
            "which",
            "was",
            "a",
            "surprise",
            "what",
            "that",
          ],
          hint: HINT,
          explanation: "Perfeito! “He arrived early, which was a surprise.” , which…",
          correction: "O certo é **He arrived early, which was a surprise.** , which…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My phone died, ",
          after: " meant I couldn't call a taxi.",
          options: ["which", "what", "that"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! → which (não what).",
          correction: "Quase! → **which** (não what).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The restaurant was full, ",
          after: " was a pity.",
          answer: "which",
          hint: HINT,
          explanation: "Isso! → which.",
          correction: "A resposta é **which**. → which.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They gave us a free upgrade, which was really nice.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm283S9.mp3"),
          options: [
            "They gave us a free breakfast, which was really nice.",
            "They gave us a free upgrade, which was really nice.",
            "They gave us a free upgrade, which was really strange.",
          ],
          correctAnswer: "They gave us a free upgrade, which was really nice.",
          hint: "Escute upgrade / breakfast e nice / strange.",
          explanation: "Ótimo ouvido! “They gave us a free upgrade, which was really nice.”",
          correction: "A frase é **They gave us a free upgrade, which was really nice.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She lost her keys, ",
          after: " was annoying.",
          options: ["what", "which", "that"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! A frase toda → , which. Lição completa! 🎉",
          correction: "Quase! A frase toda → , **which**.",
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
  storageKey: "@curso_progress_grammar_lab_A0-A1",
  nextRouteName: "GrammarLab",
  screenName: "GrammarLabA0A1LessonScreen",
});

import createLessonScreen from "../../LessonScreen";

// Comparatives & superlatives (advanced) (B1-B2), aula 4 (The more…, the more…): proporção.
// Set 28 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**The + comparativo…, the + comparativo = quanto mais…, mais…**: The more you practise, the better you get.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The more you practise, ",
          after: " you get.",
          options: ["the better", "better", "the best"],
          correctAnswer: "the better",
          hint: HINT,
          explanation: "Isso aí! → the better.",
          correction: "Quase! → **the better**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " I sleep, the more tired I feel.",
          options: ["More", "Most", "The more"],
          correctAnswer: "The more",
          hint: HINT,
          explanation: "Isso aí! → The more.",
          correction: "Quase! → **The more**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The ",
          after: " (early) we leave, the less traffic we'll have.",
          answer: "earlier",
          hint: HINT,
          explanation: "Isso! The earlier…",
          correction: "A resposta é **earlier**. The earlier…",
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
            ["The more you eat,", "the fatter you get."],
            ["The sooner we start,", "the sooner we finish."],
            ["The older I get,", "the wiser I become."],
            ["The hotter it gets,", "the more I sweat."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! The more…, the more…",
          correction: "Esse par não combina. The more you eat, = the fatter you get. · The sooner we start, = the sooner we finish. · The older I get, = the wiser I become. · The hotter it gets, = the more I sweat..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The longer you wait, the more expensive the tickets get.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm302S5.mp3"),
          options: [
            "The longer you wait, the cheaper the tickets get.",
            "The longer you wait, the more expensive the tickets get.",
            "The more you wait, the more expensive the tickets get.",
          ],
          correctAnswer: "The longer you wait, the more expensive the tickets get.",
          hint: "Escute more expensive / cheaper e longer / more.",
          explanation: "Ótimo ouvido! “The longer you wait, the more expensive the tickets get.”",
          correction: "A frase é **The longer you wait, the more expensive the tickets get.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Quanto antes, melhor.",
          answer: ["The", "sooner,", "the", "better"],
          bank: ["The", "sooner,", "the", "better", "soon", "best"],
          hint: HINT,
          explanation: "Perfeito! “The sooner, the better.” The sooner, the better.",
          correction: "O certo é **The sooner, the better.** The sooner, the better.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The bigger the house, ",
          after: " it is to clean.",
          options: ["harder", "the hardest", "the harder"],
          correctAnswer: "the harder",
          hint: HINT,
          explanation: "Isso aí! → the harder.",
          correction: "Quase! → **the harder**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The more I learn, the ",
          after: " (much) I want to know. (comparativo)",
          answer: "more",
          hint: HINT,
          explanation: "Isso! the more.",
          correction: "A resposta é **more**. the more.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The more, the merrier!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm302S9.mp3"),
          options: [
            "The more, the merrier!",
            "The more, the better!",
            "The less, the merrier!",
          ],
          correctAnswer: "The more, the merrier!",
          hint: "Escute merrier / better e more / less.",
          explanation: "Ótimo ouvido! “The more, the merrier!”",
          correction: "A frase é **The more, the merrier!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The ",
          after: " you drive, the more dangerous it is.",
          options: ["fastest", "faster", "fast"],
          correctAnswer: "faster",
          hint: HINT,
          explanation: "Isso aí! The faster… Lição completa! 🎉",
          correction: "Quase! The **faster**…",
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

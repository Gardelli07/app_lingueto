import createLessonScreen from "../../LessonScreen";

// Future continuous & future perfect (B1-B2), aula 1 (Future continuous): will be + -ing.
// Set 11 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**will be + -ing**: ação em andamento num momento do futuro. This time tomorrow, I'll be flying to Rome.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This time tomorrow, I'll be ",
          after: " to Rome.",
          options: ["fly", "flown", "flying"],
          correctAnswer: "flying",
          hint: HINT,
          explanation: "Isso aí! will be + flying.",
          correction: "Quase! will be + **flying**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "At 8 p.m. we ",
          after: " dinner, so call later.",
          options: ["have had", "will be having", "had"],
          correctAnswer: "will be having",
          hint: HINT,
          explanation: "Isso aí! Em andamento às 8 → will be having.",
          correction: "Quase! Em andamento às 8 → **will be having**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Don't call at 10. I'll be ",
          after: " (sleep).",
          answer: "sleeping",
          hint: HINT,
          explanation: "Isso! will be + sleeping.",
          correction: "A resposta é **sleeping**. will be + sleeping.",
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
            ["I'll be working.", "Vou estar trabalhando."],
            ["She'll be driving.", "Ela vai estar dirigindo."],
            ["We'll be waiting.", "Vamos estar esperando."],
            ["They won't be sleeping.", "Eles não vão estar dormindo."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Frases no future continuous.",
          correction: "Esse par não combina. I'll be working. = Vou estar trabalhando. · She'll be driving. = Ela vai estar dirigindo. · We'll be waiting. = Vamos estar esperando. · They won't be sleeping. = Eles não vão estar dormindo..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "At noon tomorrow, I'll be sitting on the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm186S5.mp3"),
          options: [
            "At noon tomorrow, I'll be sitting on the beach.",
            "At noon tomorrow, I'll be sitting by the pool.",
            "At noon today, I was sitting on the beach.",
          ],
          correctAnswer: "At noon tomorrow, I'll be sitting on the beach.",
          hint: "Escute beach / pool e I'll be sitting.",
          explanation: "Ótimo ouvido! “At noon tomorrow, I'll be sitting on the beach.”",
          correction: "A frase é **At noon tomorrow, I'll be sitting on the beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Amanhã a essa hora eu vou estar trabalhando.",
          answer: ["This", "time", "tomorrow", "I'll", "be", "working"],
          bank: [
            "This",
            "time",
            "tomorrow",
            "I'll",
            "be",
            "working",
            "work",
            "been",
          ],
          hint: HINT,
          explanation: "Perfeito! “This time tomorrow I'll be working.” will be + -ing.",
          correction: "O certo é **This time tomorrow I'll be working.** will be + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "In ten years, people ",
          after: " flying cars.",
          options: ["will be driving", "are driving now", "drove"],
          correctAnswer: "will be driving",
          hint: HINT,
          explanation: "Isso aí! Em andamento no futuro → will be driving.",
          correction: "Quase! Em andamento no futuro → **will be driving**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I won't be ",
          after: " (use) my laptop tonight, so you can borrow it.",
          answer: "using",
          hint: HINT,
          explanation: "Isso! won't be + using.",
          correction: "A resposta é **using**. won't be + using.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We'll be waiting for you at the airport.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm186S9.mp3"),
          options: [
            "We'll be waiting for you at the station.",
            "We were waiting for you at the airport.",
            "We'll be waiting for you at the airport.",
          ],
          correctAnswer: "We'll be waiting for you at the airport.",
          hint: "Escute We'll be / We were e airport / station.",
          explanation: "Ótimo ouvido! “We'll be waiting for you at the airport.”",
          correction: "A frase é **We'll be waiting for you at the airport.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Next week at this time, she ",
          after: " on a beach in Bali.",
          options: ["lies", "will be lying", "has lain"],
          correctAnswer: "will be lying",
          hint: HINT,
          explanation: "Isso aí! Em andamento → will be lying. Lição completa! 🎉",
          correction: "Quase! Em andamento → **will be lying**.",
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

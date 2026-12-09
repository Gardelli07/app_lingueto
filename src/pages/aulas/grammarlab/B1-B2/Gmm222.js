import createLessonScreen from "../../LessonScreen";

// SET 16 (B1-B2), aula 4 (Unless): a não ser que.
// Set 16 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**unless = if… not (a não ser que)**: You won't pass unless you study. (= if you don't study). Depois de unless, verbo afirmativo.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You won't pass ",
          after: " you study.",
          options: ["if", "when", "unless"],
          correctAnswer: "unless",
          hint: HINT,
          explanation: "Isso aí! = if you don't → unless.",
          correction: "Quase! = if you don't → **unless**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll go to the beach unless it ",
          after: ".",
          options: ["doesn't rain", "rains", "will rain"],
          correctAnswer: "rains",
          hint: HINT,
          explanation: "Isso aí! Depois de unless, afirmativo → rains.",
          correction: "Quase! Depois de unless, afirmativo → **rains**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Unless you hurry, you ",
          after: " (miss) the bus.",
          answer: "will miss",
          instruction: "Type the missing word. Use will.",
          hint: HINT,
          explanation: "Isso! will miss.",
          correction: "A resposta é **will miss**. will miss.",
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
            ["unless", "a não ser que"],
            ["unless you hurry", "se você não se apressar"],
            ["unless it rains", "a não ser que chova"],
            ["unless he calls", "se ele não ligar"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Unless.",
          correction: "Esse par não combina. unless = a não ser que · unless you hurry = se você não se apressar · unless it rains = a não ser que chova · unless he calls = se ele não ligar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I won't go unless you come with me.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm222S5.mp3"),
          options: [
            "I won't go unless you come with me.",
            "I won't go if you come with me.",
            "I'll go unless you come with me.",
          ],
          correctAnswer: "I won't go unless you come with me.",
          hint: "Escute won't / will e unless / if.",
          explanation: "Ótimo ouvido! “I won't go unless you come with me.”",
          correction: "A frase é **I won't go unless you come with me.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Não vou ligar a não ser que seja urgente.",
          answer: ["I", "won't", "call", "unless", "it's", "urgent"],
          bank: ["I", "won't", "call", "unless", "it's", "urgent", "if", "isn't"],
          hint: HINT,
          explanation: "Perfeito! “I won't call unless it's urgent.” won't… unless…",
          correction: "O certo é **I won't call unless it's urgent.** won't… unless…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Unless you ",
          after: " a ticket, you can't come in.",
          options: ["don't have", "will have", "have"],
          correctAnswer: "have",
          hint: HINT,
          explanation: "Isso aí! Unless + afirmativo → have.",
          correction: "Quase! Unless + afirmativo → **have**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We will eat outside ",
          after: " it is too cold. (= a não ser que)",
          answer: "unless",
          hint: HINT,
          explanation: "Isso! unless.",
          correction: "A resposta é **unless**. unless.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Unless the price goes down, we won't buy it.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm222S9.mp3"),
          options: [
            "Unless the price goes up, we won't buy it.",
            "Unless the price goes down, we won't buy it.",
            "If the price goes down, we'll buy it.",
          ],
          correctAnswer: "Unless the price goes down, we won't buy it.",
          hint: "Escute unless / if e down / up.",
          explanation: "Ótimo ouvido! “Unless the price goes down, we won't buy it.”",
          correction: "A frase é **Unless the price goes down, we won't buy it.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She'll be angry ",
          after: " you say sorry.",
          options: ["unless", "if", "when"],
          correctAnswer: "unless",
          hint: HINT,
          explanation: "Isso aí! = if you don't → unless. Lição completa! 🎉",
          correction: "Quase! = if you don't → **unless**.",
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

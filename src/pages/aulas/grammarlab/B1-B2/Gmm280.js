import createLessonScreen from "../../LessonScreen";

// Non-defining relative clauses (B1-B2), aula 2 (Which (not that)): nunca that nas não definidoras.
// Set 25 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Na oração não definidora use which para coisas e who para pessoas. Nunca use that: Rio, which is in Brazil… (não ~~Rio, that is…~~)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Rio, ",
          after: " is in Brazil, is beautiful.",
          options: ["which", "that", "who"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! Coisa + vírgulas → which.",
          correction: "Quase! Coisa + vírgulas → **which**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My car, ",
          after: " is ten years old, still works perfectly.",
          options: ["that", "who", "which"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! Coisa + vírgulas → which (nunca that).",
          correction: "Quase! Coisa + vírgulas → **which** (nunca that).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The Everglades, ",
          after: " are in Florida, are full of alligators.",
          answer: "which",
          hint: HINT,
          explanation: "Isso! Lugar/coisa + vírgulas → which.",
          correction: "A resposta é **which**. Lugar/coisa + vírgulas → which.",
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
            ["Orlando,", "which has many theme parks, …"],
            ["My phone,", "which I bought last year, …"],
            ["Coffee,", "which comes from Brazil, …"],
            ["This book,", "which is very long, …"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Which.",
          correction: "Esse par não combina. Orlando, = which has many theme parks, … · My phone, = which I bought last year, … · Coffee, = which comes from Brazil, … · This book, = which is very long, ….",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The Statue of Liberty, which was a gift from France, is in New York.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm280S5.mp3"),
          options: [
            "The Statue of Liberty, which was a gift from Spain, is in New York.",
            "The Statue of Liberty, which was a gift from France, is in New York.",
            "The Statue of Liberty, that was a gift from France, is in New York.",
          ],
          correctAnswer: "The Statue of Liberty, which was a gift from France, is in New York.",
          hint: "Escute France / Spain e which / that.",
          explanation: "Ótimo ouvido! “The Statue of Liberty, which was a gift from France, is in New York.”",
          correction: "A frase é **The Statue of Liberty, which was a gift from France, is in New York.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O apartamento, que tem vista para o mar, é caro.",
          answer: [
            "The",
            "apartment,",
            "which",
            "has",
            "an",
            "ocean",
            "view,",
            "is",
            "expensive",
          ],
          bank: [
            "The",
            "apartment,",
            "which",
            "has",
            "an",
            "ocean",
            "view,",
            "is",
            "expensive",
            "that",
            "who",
          ],
          hint: HINT,
          explanation: "Perfeito! “The apartment, which has an ocean view, is expensive.” which + vírgulas.",
          correction: "O certo é **The apartment, which has an ocean view, is expensive.** which + vírgulas.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Disney World, ",
          after: " opened in 1971, is huge.",
          options: ["who", "that", "which"],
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
          before: "This jacket, which I ",
          after: " (buy) in Miami, was very cheap. (passado)",
          answer: "bought",
          hint: HINT,
          explanation: "Isso! which I bought.",
          correction: "A resposta é **bought**. which I bought.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Our flight, which was supposed to leave at nine, was delayed.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm280S9.mp3"),
          options: [
            "Our flight, which was supposed to leave at nine, was delayed.",
            "Our flight, which was supposed to leave at five, was delayed.",
            "Our flight, which was supposed to leave at nine, was cancelled.",
          ],
          correctAnswer: "Our flight, which was supposed to leave at nine, was delayed.",
          hint: "Escute nine / five e delayed / cancelled.",
          explanation: "Ótimo ouvido! “Our flight, which was supposed to leave at nine, was delayed.”",
          correction: "A frase é **Our flight, which was supposed to leave at nine, was delayed.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Florida, ",
          after: " is called the Sunshine State, is warm.",
          options: ["that", "which", "who"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! Vírgulas → which (nunca that). Lição completa! 🎉",
          correction: "Quase! Vírgulas → **which** (nunca that).",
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

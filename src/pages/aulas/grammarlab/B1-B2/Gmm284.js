import createLessonScreen from "../../LessonScreen";

// Non-defining relative clauses (B1-B2), aula 6 (Review): mistura das aulas 1–5.
// Set 25 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Oração não definidora = informação extra, entre vírgulas. Sem ela a frase continua clara: My brother, who lives in Paris, is a chef. O pronome nunca pode sair.";
const HINT_2 =
  "Na oração não definidora use which para coisas e who para pessoas. Nunca use that: Rio, which is in Brazil… (não ~~Rio, that is…~~)";
const HINT_3 =
  "**whose / where / when também aparecem com vírgulas**: Lisbon, where I studied, is lovely. My aunt, whose son is a pilot, … In 2015, when I moved here, …";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My uncle, ",
          after: " lives in Texas, has a ranch.",
          options: ["who", "which", "that"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa + vírgulas → who.",
          correction: "Quase! Pessoa + vírgulas → **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Tampa, ",
          after: " is on the west coast, is famous for its bay.",
          options: ["that", "who", "which"],
          correctAnswer: "which",
          hint: HINT_2,
          explanation: "Isso aí! → which.",
          correction: "Quase! → **which**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Paul, ",
          after: " wife is Brazilian, speaks Portuguese.",
          options: ["whose", "who", "which"],
          correctAnswer: "whose",
          hint: HINT_3,
          explanation: "Isso aí! Posse → whose.",
          correction: "Quase! Posse → **whose**.",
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
            ["My mom,", "who is a teacher, …"],
            ["Miami,", "where I live, …"],
            ["He forgot my birthday,", "which made me sad."],
            ["Anna,", "whose dog is huge, …"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. My mom, = who is a teacher, … · Miami, = where I live, … · He forgot my birthday, = which made me sad. · Anna, = whose dog is huge, ….",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The Keys, which are a chain of islands, are beautiful.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm284S5.mp3"),
          options: [
            "The Keys, which are a group of islands, are beautiful.",
            "The Keys, which are a chain of islands, are beautiful.",
            "The Keys, which are a chain of islands, are expensive.",
          ],
          correctAnswer: "The Keys, which are a chain of islands, are beautiful.",
          hint: "Escute chain / group e beautiful / expensive.",
          explanation: "Ótimo ouvido! “The Keys, which are a chain of islands, are beautiful.”",
          correction: "A frase é **The Keys, which are a chain of islands, are beautiful.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He fell asleep in the meeting, ",
          after: " was embarrassing.",
          answer: "which",
          hint: "**, which pode se referir à frase inteira (= e isso)**: He didn't call, which was strange. (O fato de ele não ligar foi estranho.)",
          explanation: "Isso! → which.",
          correction: "A resposta é **which**. → which.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Minha avó, que tem 90 anos, ainda cozinha.",
          answer: ["My", "grandmother,", "who", "is", "90,", "still", "cooks"],
          bank: [
            "My",
            "grandmother,",
            "who",
            "is",
            "90,",
            "still",
            "cooks",
            "that",
            "which",
          ],
          hint: HINT,
          explanation: "Perfeito! “My grandmother, who is 90, still cooks.” who + vírgulas.",
          correction: "O certo é **My grandmother, who is 90, still cooks.** who + vírgulas.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "New York, ",
          after: " is huge, never sleeps.",
          options: ["that", "who", "which"],
          correctAnswer: "which",
          hint: HINT_2,
          explanation: "Isso aí! Vírgulas → which.",
          correction: "Quase! Vírgulas → **which**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "In 2010, when I first visited Florida, I was only ten.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm284S9.mp3"),
          options: [
            "In 2010, when I first visited Florida, I was only ten.",
            "In 2012, when I first visited Florida, I was only ten.",
            "In 2010, when I first visited Florida, I was only twelve.",
          ],
          correctAnswer: "In 2010, when I first visited Florida, I was only ten.",
          hint: "Escute os números.",
          explanation: "Ótimo ouvido! “In 2010, when I first visited Florida, I was only ten.”",
          correction: "A frase é **In 2010, when I first visited Florida, I was only ten.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "My dad, ",
          after: " car is red, drives very fast. (posse)",
          answer: "whose",
          hint: HINT_3,
          explanation: "Isso! Posse → whose. Set 25 completo! 🎉",
          correction: "A resposta é **whose**. Posse → whose.",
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

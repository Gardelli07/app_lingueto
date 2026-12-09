import createLessonScreen from "../../LessonScreen";

// Reported questions & commands (B1-B2), aula 3 (Commands): told / asked + pessoa + to.
// Set 23 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Ordens**: told / asked + pessoa + to + verbo: “Sit down!” → The teacher told us to sit down.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Sit down!” → The teacher told us ",
          after: " down.",
          options: ["to sit", "sit", "sitting"],
          correctAnswer: "to sit",
          hint: HINT,
          explanation: "Isso aí! told us + to sit.",
          correction: "Quase! told us + **to sit**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Open the window, please.” → She asked me ",
          after: " the window.",
          options: ["open", "to open", "opening"],
          correctAnswer: "to open",
          hint: HINT,
          explanation: "Isso aí! asked me + to open.",
          correction: "Quase! asked me + **to open**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Wait here.” → He told me to ",
          after: " there.",
          answer: "wait",
          hint: HINT,
          explanation: "Isso! to + wait.",
          correction: "A resposta é **wait**. to + wait.",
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
            ["“Come in!”", "He told me to come in."],
            ["“Be quiet!”", "He told us to be quiet."],
            ["“Call me.”", "She asked me to call her."],
            ["“Hurry up!”", "He told them to hurry up."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the direct speech, then the reported speech.",
          hint: HINT,
          explanation: "Mandou bem! Ordens.",
          correction: "Esse par não combina. “Come in!” = He told me to come in. · “Be quiet!” = He told us to be quiet. · “Call me.” = She asked me to call her. · “Hurry up!” = He told them to hurry up..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The guide told us to stay together.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm268S5.mp3"),
          options: [
            "The guide told us not to stay together.",
            "The guide told us to stay together.",
            "The guide asked us to stay together.",
          ],
          correctAnswer: "The guide told us to stay together.",
          hint: "Escute to / not to e told / asked.",
          explanation: "Ótimo ouvido! “The guide told us to stay together.”",
          correction: "A frase é **The guide told us to stay together.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "A professora nos mandou abrir os livros.",
          answer: ["The", "teacher", "told", "us", "to", "open", "our", "books"],
          bank: [
            "The",
            "teacher",
            "told",
            "us",
            "to",
            "open",
            "our",
            "books",
            "said",
            "opening",
          ],
          hint: HINT,
          explanation: "Perfeito! “The teacher told us to open our books.” told + pessoa + to.",
          correction: "O certo é **The teacher told us to open our books.** told + pessoa + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The police officer told the driver ",
          after: " out of the car.",
          options: ["to get", "get", "got"],
          correctAnswer: "to get",
          hint: HINT,
          explanation: "Isso aí! → to get.",
          correction: "Quase! → **to get**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Show me your passport.” → The officer ",
          after: " me to show my passport. (passado de tell)",
          answer: "told",
          hint: HINT,
          explanation: "Isso! told me to.",
          correction: "A resposta é **told**. told me to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My mom asked me to buy some milk.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm268S9.mp3"),
          options: [
            "My mom told me to buy some milk.",
            "My mom asked me to buy some bread.",
            "My mom asked me to buy some milk.",
          ],
          correctAnswer: "My mom asked me to buy some milk.",
          hint: "Escute asked / told e milk / bread.",
          explanation: "Ótimo ouvido! “My mom asked me to buy some milk.”",
          correction: "A frase é **My mom asked me to buy some milk.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She told ",
          after: " to clean their rooms.",
          options: ["to the kids", "the kids", "that the kids"],
          correctAnswer: "the kids",
          hint: HINT,
          explanation: "Isso aí! told + pessoa + to. Lição completa! 🎉",
          correction: "Quase! told + pessoa + to.",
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

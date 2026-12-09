import createLessonScreen from "../../LessonScreen";

// SET 20 (B1-B2), aula 2 (Past simple passive): was / were + particípio.
// Set 20 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Voz passiva no passado**: was / were + particípio: The bridge was built in 1932. The letters were sent yesterday.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The bridge ",
          after: " in 1932.",
          options: ["built", "were built", "was built"],
          correctAnswer: "was built",
          hint: HINT,
          explanation: "Isso aí! Passado singular → was built.",
          correction: "Quase! Passado singular → **was built**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The letters ",
          after: " yesterday.",
          options: ["was sent", "were sent", "sent"],
          correctAnswer: "were sent",
          hint: HINT,
          explanation: "Isso aí! Plural → were sent.",
          correction: "Quase! Plural → **were sent**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "My phone was ",
          after: " (steal) last night.",
          answer: "stolen",
          hint: HINT,
          explanation: "Isso! was + stolen.",
          correction: "A resposta é **stolen**. was + stolen.",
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
            ["was built", "foi construído"],
            ["were invited", "foram convidados"],
            ["was born", "nasceu"],
            ["was found", "foi encontrado"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Passiva no passado.",
          correction: "Esse par não combina. was built = foi construído · were invited = foram convidados · was born = nasceu · was found = foi encontrado.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The house was painted last summer.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm247S5.mp3"),
          options: [
            "The house is painted every summer.",
            "The house was painted last summer.",
            "The house was painted last winter.",
          ],
          correctAnswer: "The house was painted last summer.",
          hint: "Escute was / is e summer / winter.",
          explanation: "Ótimo ouvido! “The house was painted last summer.”",
          correction: "A frase é **The house was painted last summer.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu nasci em São Paulo.",
          answer: ["I", "was", "born", "in", "São", "Paulo"],
          bank: ["I", "was", "born", "in", "São", "Paulo", "am", "borned"],
          hint: HINT,
          explanation: "Perfeito! “I was born in São Paulo.” was born.",
          correction: "O certo é **I was born in São Paulo.** was born.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We ",
          after: " to the wedding.",
          options: ["were invited", "was invited", "invited"],
          correctAnswer: "were invited",
          hint: HINT,
          explanation: "Isso aí! We → were invited.",
          correction: "Quase! We → **were invited**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The thieves were ",
          after: " (catch) by the police.",
          answer: "caught",
          hint: HINT,
          explanation: "Isso! were + caught.",
          correction: "A resposta é **caught**. were + caught.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Walt Disney World was opened in 1971.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm247S9.mp3"),
          options: [
            "Walt Disney World was opened in 1981.",
            "Walt Disney World is opened in 1971.",
            "Walt Disney World was opened in 1971.",
          ],
          correctAnswer: "Walt Disney World was opened in 1971.",
          hint: "Escute o ano e was / is.",
          explanation: "Ótimo ouvido! “Walt Disney World was opened in 1971.”",
          correction: "A frase é **Walt Disney World was opened in 1971.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The film ",
          after: " in Florida.",
          options: ["filmed", "were filmed", "was filmed"],
          correctAnswer: "was filmed",
          hint: HINT,
          explanation: "Isso aí! Singular → was filmed. Lição completa! 🎉",
          correction: "Quase! Singular → **was filmed**.",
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

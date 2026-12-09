import createLessonScreen from "../../LessonScreen";

// Reported questions & commands (B1-B2), aula 2 (Wh- questions): asked where / when / why + ordem de frase afirmativa.
// Set 23 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pergunta com wh-**: asked + where / when / why / what + sujeito + verbo (ordem de afirmação): “Where do you live?” → He asked where I lived. (não ~~where did I live~~)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Where do you live?” → He asked where I ",
          after: ".",
          options: ["did live", "do live", "lived"],
          correctAnswer: "lived",
          hint: HINT,
          explanation: "Isso aí! Ordem afirmativa → lived.",
          correction: "Quase! Ordem afirmativa → **lived**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“What time is it?” → She asked what time ",
          after: ".",
          options: ["was it", "it was", "is it"],
          correctAnswer: "it was",
          hint: HINT,
          explanation: "Isso aí! Ordem afirmativa → it was.",
          correction: "Quase! Ordem afirmativa → **it was**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Why are you crying?” → He asked why I ",
          after: " crying.",
          answer: "was",
          hint: HINT,
          explanation: "Isso! are → was.",
          correction: "A resposta é **was**. are → was.",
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
            ["“Where is the bank?”", "He asked where the bank was."],
            ["“What's your name?”", "He asked what my name was."],
            ["“How old are you?”", "He asked how old I was."],
            ["“When did you arrive?”", "He asked when I had arrived."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the direct speech, then the reported speech.",
          hint: HINT,
          explanation: "Mandou bem! Perguntas wh-.",
          correction: "Esse par não combina. “Where is the bank?” = He asked where the bank was. · “What's your name?” = He asked what my name was. · “How old are you?” = He asked how old I was. · “When did you arrive?” = He asked when I had arrived..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She asked me where I had bought my shoes.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm267S5.mp3"),
          options: [
            "She asked me where had I bought my shoes.",
            "She asked me where I had bought my shoes.",
            "She asked me where I had bought my bag.",
          ],
          correctAnswer: "She asked me where I had bought my shoes.",
          hint: "Escute a ordem e shoes / bag.",
          explanation: "Ótimo ouvido! “She asked me where I had bought my shoes.”",
          correction: "A frase é **She asked me where I had bought my shoes.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele perguntou quanto custava.",
          answer: ["He", "asked", "how", "much", "it", "cost"],
          bank: ["He", "asked", "how", "much", "it", "cost", "did", "costs"],
          hint: HINT,
          explanation: "Perfeito! “He asked how much it cost.” how much + it cost.",
          correction: "O certo é **He asked how much it cost.** how much + it cost.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“How did you find us?” → They asked how I ",
          after: " them.",
          options: ["did find", "found did", "had found"],
          correctAnswer: "had found",
          hint: HINT,
          explanation: "Isso aí! did find → had found.",
          correction: "Quase! did find → **had found**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“When will you be back?” → She asked when I ",
          after: " be back.",
          answer: "would",
          hint: HINT,
          explanation: "Isso! will → would.",
          correction: "A resposta é **would**. will → would.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The officer asked how long we were staying in Florida.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm267S9.mp3"),
          options: [
            "The officer asked how long we were staying in Florida.",
            "The officer asked how long were we staying in Florida.",
            "The officer asked where we were staying in Florida.",
          ],
          correctAnswer: "The officer asked how long we were staying in Florida.",
          hint: "Escute a ordem e how long / where.",
          explanation: "Ótimo ouvido! “The officer asked how long we were staying in Florida.”",
          correction: "A frase é **The officer asked how long we were staying in Florida.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Who are you waiting for?” → He asked who I ",
          after: " waiting for.",
          options: ["am", "were", "was"],
          correctAnswer: "was",
          hint: HINT,
          explanation: "Isso aí! → was. Lição completa! 🎉",
          correction: "Quase! → **was**.",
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

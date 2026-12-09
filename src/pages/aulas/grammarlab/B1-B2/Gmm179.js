import createLessonScreen from "../../LessonScreen";

// Future forms (B1-B2), aula 1 (Will): decisões na hora, promessas, ofertas, previsões.
// Set 10 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**will + verbo**: decisão na hora (I'll get it!), promessa (I'll call you), oferta (I'll help) e previsão / opinião (I think it will rain).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The phone is ringing. – I ",
          after: " get it!",
          options: ["'ll", "'m going to", "get"],
          correctAnswer: "'ll",
          hint: HINT,
          explanation: "Isso aí! Decisão na hora → I'll.",
          correction: "Quase! Decisão na hora → I'll.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't worry. I ",
          after: " tell anyone.",
          options: ["don't", "'m not", "won't"],
          correctAnswer: "won't",
          hint: HINT,
          explanation: "Isso aí! Promessa negativa → won't.",
          correction: "Quase! Promessa negativa → **won't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I think it ",
          after: " (be) a great party.",
          answer: "will be",
          hint: HINT,
          explanation: "Isso! Opinião sobre o futuro → will be.",
          correction: "A resposta é **will be**. Opinião sobre o futuro → will be.",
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
            ["I'll help you.", "oferta"],
            ["I'll call you tomorrow.", "promessa"],
            ["I'll have the fish.", "decisão na hora"],
            ["It will be cold.", "previsão"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its use.",
          hint: HINT,
          explanation: "Mandou bem! Usos do will.",
          correction: "Esse par não combina. I'll help you. = oferta · I'll call you tomorrow. = promessa · I'll have the fish. = decisão na hora · It will be cold. = previsão.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'll send you the file tonight.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm179S5.mp3"),
          options: [
            "I'll send you the file tomorrow.",
            "I'll send you the file tonight.",
            "I sent you the file tonight.",
          ],
          correctAnswer: "I'll send you the file tonight.",
          hint: "Escute I'll send e o final: tonight ou tomorrow.",
          explanation: "Ótimo ouvido! “I'll send you the file tonight.”",
          correction: "A frase é **I'll send you the file tonight.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu vou te ajudar com as malas.",
          answer: ["I'll", "help", "you", "with", "the", "bags"],
          bank: ["I'll", "help", "you", "with", "the", "bags", "helping", "will"],
          hint: HINT,
          explanation: "Perfeito! “I'll help you with the bags.” Oferta → I'll help.",
          correction: "O certo é **I'll help you with the bags.** Oferta → I'll help.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Maybe she ",
          after: " come later.",
          options: ["will", "is", "going"],
          correctAnswer: "will",
          hint: HINT,
          explanation: "Isso aí! Maybe + will.",
          correction: "Quase! Maybe + **will**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I promise I will ",
          after: " be late.",
          answer: "not",
          hint: HINT,
          explanation: "Isso! Promessa negativa → will not (won't).",
          correction: "A resposta é **not**. Promessa negativa → will not (won't).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Will you marry me?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm179S9.mp3"),
          options: ["Will you carry me?", "Would you marry me?", "Will you marry me?"],
          correctAnswer: "Will you marry me?",
          hint: "Escute Will ou Would, e marry ou carry.",
          explanation: "Ótimo ouvido! “Will you marry me?”",
          correction: "A frase é **Will you marry me?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Robots ",
          after: " do most jobs in the future, I think.",
          options: ["are doing", "will", "do"],
          correctAnswer: "will",
          hint: HINT,
          explanation: "Isso aí! Previsão / opinião → will. Lição completa! 🎉",
          correction: "Quase! Previsão / opinião → **will**.",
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

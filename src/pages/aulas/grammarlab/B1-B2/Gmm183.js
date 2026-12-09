import createLessonScreen from "../../LessonScreen";

// Future forms (B1-B2), aula 5 (Will or going to?): decisão na hora × plano.
// Set 10 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Decidiu agora → will. Já tinha decidido antes → going to. Vendo a evidência → going to.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "A: We have no milk. B: Oh, I ",
          after: " buy some.",
          options: ["'m going to", "'ll", "buy"],
          correctAnswer: "'ll",
          hint: HINT,
          explanation: "Isso aí! Decidiu agora → I'll.",
          correction: "Quase! Decidiu agora → I'll.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I've decided. I ",
          after: " sell my car.",
          options: ["'ll", "sell", "'m going to"],
          correctAnswer: "'m going to",
          hint: HINT,
          explanation: "Isso aí! Já decidido → going to.",
          correction: "Quase! Já decidido → going to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "A: Why are you buying paint? B: I'm ",
          after: " (go) to paint my room.",
          answer: "going",
          hint: HINT,
          explanation: "Isso! Plano → I'm going to.",
          correction: "A resposta é **going**. Plano → I'm going to.",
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
            ["I'll answer it.", "decidi agora"],
            ["I'm going to answer it.", "já planejado"],
            ["It'll be fine.", "opinião"],
            ["It's going to crash!", "evidência"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then why.",
          hint: HINT,
          explanation: "Mandou bem! Will × going to.",
          correction: "Esse par não combina. I'll answer it. = decidi agora · I'm going to answer it. = já planejado · It'll be fine. = opinião · It's going to crash! = evidência.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I think I'll have the chicken.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm183S5.mp3"),
          options: [
            "I think I'll have the chicken.",
            "I think I'm going to have the chicken.",
            "I think I'll have the fish.",
          ],
          correctAnswer: "I think I'll have the chicken.",
          hint: "Escute I'll have e chicken / fish.",
          explanation: "Ótimo ouvido! “I think I'll have the chicken.”",
          correction: "A frase é **I think I'll have the chicken.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Está muito quente. Vou abrir a janela.",
          answer: ["It's", "hot.", "I'll", "open", "the", "window"],
          bank: ["It's", "hot.", "I'll", "open", "the", "window", "going", "opens"],
          hint: HINT,
          explanation: "Perfeito! “It's hot. I'll open the window.” Decisão na hora → I'll.",
          correction: "O certo é **It's hot. I'll open the window.** Decisão na hora → I'll.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's pregnant. She ",
          after: " have a baby.",
          options: ["will", "is going to", "goes to"],
          correctAnswer: "is going to",
          hint: HINT,
          explanation: "Isso aí! Evidência → is going to.",
          correction: "Quase! Evidência → **is going to**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "A: I can't open this. B: Give it to me. I'll ",
          after: " (help) you.",
          answer: "help",
          hint: HINT,
          explanation: "Isso! Oferta na hora → I'll help.",
          correction: "A resposta é **help**. Oferta na hora → I'll help.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We're going to move to Canada next year.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm183S9.mp3"),
          options: [
            "We're going to move to Canada next year.",
            "We'll move to Canada next year, maybe.",
            "We're going to move to Canada this year.",
          ],
          correctAnswer: "We're going to move to Canada next year.",
          hint: "Escute We're going to e next / this year.",
          explanation: "Ótimo ouvido! “We're going to move to Canada next year.”",
          correction: "A frase é **We're going to move to Canada next year.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I don't feel well. I think I ",
          after: " be sick!",
          options: ["'ll", "be", "'m going to"],
          correctAnswer: "'m going to",
          hint: HINT,
          explanation: "Isso aí! Evidência (sinto agora) → I'm going to. Lição completa! 🎉",
          correction: "Quase! Evidência (sinto agora) → I'm going to.",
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

import createLessonScreen from "../../LessonScreen";

// Future continuous & future perfect (B1-B2), aula 2 (Polite questions): Will you be…? para perguntar planos.
// Set 11 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Will you be + -ing…? é um jeito educado de perguntar os planos de alguém, sem pressionar: Will you be using the car tonight?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " you be using the car tonight?",
          options: ["Do", "Are", "Will"],
          correctAnswer: "Will",
          hint: HINT,
          explanation: "Isso aí! Pergunta educada → Will you be using…?",
          correction: "Quase! Pergunta educada → **Will** you be using…?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Will you be ",
          after: " to the meeting tomorrow?",
          options: ["come", "coming", "came"],
          correctAnswer: "coming",
          hint: HINT,
          explanation: "Isso aí! Will you be + coming.",
          correction: "Quase! Will you be + **coming**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Will you be ",
          after: " (stay) for dinner?",
          answer: "staying",
          hint: HINT,
          explanation: "Isso! Will you be + staying.",
          correction: "A resposta é **staying**. Will you be + staying.",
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
            ["Will you be using the car?", "Você vai usar o carro?"],
            ["Will you be working late?", "Você vai trabalhar até tarde?"],
            ["Will you be joining us?", "Você vai se juntar a nós?"],
            ["Will you be paying by card?", "Vai pagar com cartão?"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Perguntas educadas.",
          correction: "Esse par não combina. Will you be using the car? = Você vai usar o carro? · Will you be working late? = Você vai trabalhar até tarde? · Will you be joining us? = Você vai se juntar a nós? · Will you be paying by card? = Vai pagar com cartão?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Will you be joining us for lunch?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm187S5.mp3"),
          options: [
            "Will you be joining us for lunch?",
            "Will you be joining us for dinner?",
            "Would you join us for lunch?",
          ],
          correctAnswer: "Will you be joining us for lunch?",
          hint: "Escute Will you be / Would you e lunch / dinner.",
          explanation: "Ótimo ouvido! “Will you be joining us for lunch?”",
          correction: "A frase é **Will you be joining us for lunch?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você vai passar pelo mercado?",
          answer: ["Will", "you", "be", "passing", "the", "supermarket"],
          bank: [
            "Will",
            "you",
            "be",
            "passing",
            "the",
            "supermarket",
            "pass",
            "are",
          ],
          hint: HINT,
          explanation: "Perfeito! “Will you be passing the supermarket?” Pergunta educada sobre planos.",
          correction: "O certo é **Will you be passing the supermarket?** Pergunta educada sobre planos.",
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
          after: " you be needing anything else, sir?",
          options: ["Are", "Will", "Do"],
          correctAnswer: "Will",
          hint: HINT,
          explanation: "Isso aí! Atendimento educado → Will you be needing…?",
          correction: "Quase! Atendimento educado → **Will** you be needing…?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Will you be ",
          after: " (travel) for work next month?",
          answer: "travelling",
          hint: HINT,
          explanation: "Isso! Will you be + travelling (ou traveling).",
          correction: "A resposta é **travelling**. Will you be + travelling (ou traveling).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Will you be paying by card or cash?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm187S9.mp3"),
          options: [
            "Will you be paying by card or cash?",
            "Will you be paying by card or check?",
            "Are you paying by card or cash?",
          ],
          correctAnswer: "Will you be paying by card or cash?",
          hint: "Escute Will you be / Are you e cash / check.",
          explanation: "Ótimo ouvido! “Will you be paying by card or cash?”",
          correction: "A frase é **Will you be paying by card or cash?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How long will you be ",
          after: " in Brazil?",
          options: ["stay", "stayed", "staying"],
          correctAnswer: "staying",
          hint: HINT,
          explanation: "Isso aí! will you be + staying. Lição completa! 🎉",
          correction: "Quase! will you be + **staying**.",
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

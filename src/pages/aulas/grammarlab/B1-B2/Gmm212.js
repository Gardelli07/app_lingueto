import createLessonScreen from "../../LessonScreen";

// SET 15 (B1-B2), aula 1 (Should have / shouldn't have): arrependimento e crítica.
// Set 15 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**should have + particípio = deveria ter feito (e não fez)**: I should have studied more. shouldn't have + particípio = não deveria ter feito (e fez).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I failed the test. I ",
          after: " studied more.",
          options: ["should", "should had", "should have"],
          correctAnswer: "should have",
          hint: HINT,
          explanation: "Isso aí! Arrependimento → should have studied.",
          correction: "Quase! Arrependimento → **should have** studied.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I feel sick. I ",
          after: " eaten so much cake.",
          options: ["should have", "shouldn't have", "shouldn't"],
          correctAnswer: "shouldn't have",
          hint: HINT,
          explanation: "Isso aí! Comeu e não devia → shouldn't have eaten.",
          correction: "Quase! Comeu e não devia → **shouldn't have** eaten.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You should have ",
          after: " (tell) me the truth.",
          answer: "told",
          hint: HINT,
          explanation: "Isso! should have + told.",
          correction: "A resposta é **told**. should have + told.",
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
            ["I should have called.", "Eu deveria ter ligado."],
            [
              "You shouldn't have said that.",
              "Você não deveria ter dito isso.",
            ],
            ["We should have left earlier.", "Devíamos ter saído mais cedo."],
            ["She shouldn't have lied.", "Ela não deveria ter mentido."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Should have.",
          correction: "Esse par não combina. I should have called. = Eu deveria ter ligado. · You shouldn't have said that. = Você não deveria ter dito isso. · We should have left earlier. = Devíamos ter saído mais cedo. · She shouldn't have lied. = Ela não deveria ter mentido..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We should have taken a taxi.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm212S5.mp3"),
          options: [
            "We shouldn't have taken a taxi.",
            "We should have taken a taxi.",
            "We should have taken the bus.",
          ],
          correctAnswer: "We should have taken a taxi.",
          hint: "Escute should / shouldn't e taxi / bus.",
          explanation: "Ótimo ouvido! “We should have taken a taxi.”",
          correction: "A frase é **We should have taken a taxi.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu deveria ter ouvido você.",
          answer: ["I", "should", "have", "listened", "to", "you"],
          bank: ["I", "should", "have", "listened", "to", "you", "had", "listen"],
          hint: HINT,
          explanation: "Perfeito! “I should have listened to you.” should have + particípio.",
          correction: "O certo é **I should have listened to you.** should have + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He was late again. He ",
          after: " got up earlier.",
          options: ["should had", "shouldn't have", "should have"],
          correctAnswer: "should have",
          hint: HINT,
          explanation: "Isso aí! Crítica → should have got up.",
          correction: "Quase! Crítica → **should have** got up.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You shouldn't have ",
          after: " (spend) all your money.",
          answer: "spent",
          hint: HINT,
          explanation: "Isso! shouldn't have + spent.",
          correction: "A resposta é **spent**. shouldn't have + spent.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You shouldn't have bought me a present!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm212S9.mp3"),
          options: [
            "You shouldn't have bought me a present!",
            "You should have bought me a present!",
            "You shouldn't have brought me a present!",
          ],
          correctAnswer: "You shouldn't have bought me a present!",
          hint: "Escute should / shouldn't e bought / brought.",
          explanation: "Ótimo ouvido! “You shouldn't have bought me a present!”",
          correction: "A frase é **You shouldn't have bought me a present!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It was a secret. I ",
          after: " told anyone.",
          options: ["should have", "shouldn't have", "should"],
          correctAnswer: "shouldn't have",
          hint: HINT,
          explanation: "Isso aí! Contou e não devia → shouldn't have told. Lição completa! 🎉",
          correction: "Quase! Contou e não devia → **shouldn't have** told.",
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

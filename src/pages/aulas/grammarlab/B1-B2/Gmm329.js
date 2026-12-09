import createLessonScreen from "../../LessonScreen";

// Linking words & connectors (B1-B2), aula 3 (Despite / in spite of): + substantivo ou -ing.
// Set 32 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "despite / in spite of + substantivo ou -ing (nunca frase completa): Despite the rain, we had fun. In spite of being tired, she kept working.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " the rain, we had fun.",
          options: ["Despite", "Although", "However"],
          correctAnswer: "Despite",
          hint: HINT,
          explanation: "Isso aí! + substantivo → Despite.",
          correction: "Quase! + substantivo → **Despite**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "In spite ",
          after: " being tired, she kept working.",
          options: ["to", "from", "of"],
          correctAnswer: "of",
          hint: HINT,
          explanation: "Isso aí! In spite of.",
          correction: "Quase! In spite **of**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Despite ",
          after: " (feel) sick, he went to work.",
          answer: "feeling",
          hint: HINT,
          explanation: "Isso! despite + feeling.",
          correction: "A resposta é **feeling**. despite + feeling.",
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
            ["despite the rain", "apesar da chuva"],
            ["in spite of the traffic", "apesar do trânsito"],
            ["despite being late", "apesar de estar atrasado"],
            ["although it rained", "embora tenha chovido"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Despite × although.",
          correction: "Esse par não combina. despite the rain = apesar da chuva · in spite of the traffic = apesar do trânsito · despite being late = apesar de estar atrasado · although it rained = embora tenha chovido.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Despite the heat, the park was full of people.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm329S5.mp3"),
          options: [
            "Despite the rain, the park was full of people.",
            "Despite the heat, the park was full of people.",
            "Although the heat, the park was full of people.",
          ],
          correctAnswer: "Despite the heat, the park was full of people.",
          hint: "Escute heat / rain e Despite / Although.",
          explanation: "Ótimo ouvido! “Despite the heat, the park was full of people.”",
          correction: "A frase é **Despite the heat, the park was full of people.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Apesar do preço, nós compramos os ingressos.",
          answer: ["Despite", "the", "price,", "we", "bought", "the", "tickets"],
          bank: [
            "Despite",
            "the",
            "price,",
            "we",
            "bought",
            "the",
            "tickets",
            "Although",
            "of",
          ],
          hint: HINT,
          explanation: "Perfeito! “Despite the price, we bought the tickets.” Despite + substantivo.",
          correction: "O certo é **Despite the price, we bought the tickets.** Despite + substantivo.",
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
          after: " it was late, we went for a walk.",
          options: ["Although", "Despite", "In spite of"],
          correctAnswer: "Although",
          hint: HINT,
          explanation: "Isso aí! Frase completa → Although.",
          correction: "Quase! Frase completa → **Although**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "In spite of the traffic, we ",
          after: " (arrive) on time. (passado)",
          answer: "arrived",
          hint: HINT,
          explanation: "Isso! arrived.",
          correction: "A resposta é **arrived**. arrived.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "In spite of studying a lot, he didn't pass.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm329S9.mp3"),
          options: [
            "In spite of studying a lot, he didn't pass.",
            "In spite of studying a lot, he passed.",
            "Because of studying a lot, he didn't pass.",
          ],
          correctAnswer: "In spite of studying a lot, he didn't pass.",
          hint: "Escute didn't pass / passed e In spite of / Because of.",
          explanation: "Ótimo ouvido! “In spite of studying a lot, he didn't pass.”",
          correction: "A frase é **In spite of studying a lot, he didn't pass.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We enjoyed the trip ",
          after: " the long flight.",
          options: ["although", "despite", "however"],
          correctAnswer: "despite",
          hint: HINT,
          explanation: "Isso aí! + substantivo → despite. Lição completa! 🎉",
          correction: "Quase! + substantivo → **despite**.",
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

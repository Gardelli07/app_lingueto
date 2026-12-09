import createLessonScreen from "../../LessonScreen";

// Linking words & connectors (B1-B2), aula 2 (However, nevertheless): contraste entre frases.
// Set 32 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "However / Nevertheless = no entanto. Começam uma nova frase e vêm com vírgula: It was expensive. However, it was worth it.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It was expensive. ",
          after: ", it was worth it.",
          options: ["However", "Although", "Because"],
          correctAnswer: "However",
          hint: HINT,
          explanation: "Isso aí! Nova frase → However.",
          correction: "Quase! Nova frase → **However**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The test was hard. ",
          after: ", most students passed.",
          options: ["Despite", "Nevertheless", "So"],
          correctAnswer: "Nevertheless",
          hint: HINT,
          explanation: "Isso aí! Formal → Nevertheless.",
          correction: "Quase! Formal → **Nevertheless**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I wanted to go. ",
          after: ", I was too tired.",
          answer: "However",
          instruction: "Type the word for “no entanto”. Starts with H.",
          hint: HINT,
          explanation: "Isso! However.",
          correction: "A resposta é **However**. However.",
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
            ["However,", "No entanto,"],
            ["Nevertheless,", "Mesmo assim,"],
            ["On the other hand,", "Por outro lado,"],
            ["Still,", "Ainda assim,"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Conectores de contraste.",
          correction: "Esse par não combina. However, = No entanto, · Nevertheless, = Mesmo assim, · On the other hand, = Por outro lado, · Still, = Ainda assim,.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The flight was delayed. However, we arrived on time.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm328S5.mp3"),
          options: [
            "The flight was delayed. However, we arrived on time.",
            "The flight was delayed. Therefore, we arrived late.",
            "The flight was cancelled. However, we arrived on time.",
          ],
          correctAnswer: "The flight was delayed. However, we arrived on time.",
          hint: "Escute However / Therefore e delayed / cancelled.",
          explanation: "Ótimo ouvido! “The flight was delayed. However, we arrived on time.”",
          correction: "A frase é **The flight was delayed. However, we arrived on time.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O carro é velho. No entanto, funciona bem.",
          answer: ["The", "car", "is", "old.", "However,", "it", "works", "well"],
          bank: [
            "The",
            "car",
            "is",
            "old.",
            "However,",
            "it",
            "works",
            "well",
            "Although",
            "But",
          ],
          hint: HINT,
          explanation: "Perfeito! “The car is old. However, it works well.” Nova frase + However.",
          correction: "O certo é **The car is old. However, it works well.** Nova frase + However.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Living in Florida is great. ",
          after: " hand, hurricanes can be scary.",
          options: ["In other", "However", "On the other"],
          correctAnswer: "On the other",
          hint: HINT,
          explanation: "Isso aí! → On the other hand.",
          correction: "Quase! → **On the other** hand.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He's very rich. ",
          after: ", he isn't happy.",
          answer: "Nevertheless",
          instruction: "Type the word for “mesmo assim” (formal). Starts with N.",
          hint: HINT,
          explanation: "Isso! Nevertheless.",
          correction: "A resposta é **Nevertheless**. Nevertheless.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The beach was crowded. Still, we had a great day.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm328S9.mp3"),
          options: [
            "The beach was empty. Still, we had a great day.",
            "The beach was crowded. Still, we had a great day.",
            "The beach was crowded. So we had a great day.",
          ],
          correctAnswer: "The beach was crowded. Still, we had a great day.",
          hint: "Escute crowded / empty e Still / So.",
          explanation: "Ótimo ouvido! “The beach was crowded. Still, we had a great day.”",
          correction: "A frase é **The beach was crowded. Still, we had a great day.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I don't like spicy food. ",
          after: ", I loved this dish.",
          options: ["Although", "Because", "However"],
          correctAnswer: "However",
          hint: HINT,
          explanation: "Isso aí! Nova frase → However. Lição completa! 🎉",
          correction: "Quase! Nova frase → **However**.",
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

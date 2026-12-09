import createLessonScreen from "../../LessonScreen";

// SET 16 (B1-B2), aula 1 (Zero conditional): fatos gerais: if + presente, presente.
// Set 16 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Zero conditional**: if + presente, presente — fatos que são sempre verdade: If you heat ice, it melts.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you heat ice, it ",
          after: ".",
          options: ["will melt", "melted", "melts"],
          correctAnswer: "melts",
          hint: HINT,
          explanation: "Isso aí! Fato geral → presente: melts.",
          correction: "Quase! Fato geral → presente: **melts**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you ",
          after: " plants, they die.",
          options: ["don't water", "won't water", "didn't water"],
          correctAnswer: "don't water",
          hint: HINT,
          explanation: "Isso aí! Fato geral → don't water.",
          correction: "Quase! Fato geral → **don't water**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you mix red and white, you ",
          after: " (get) pink.",
          answer: "get",
          hint: HINT,
          explanation: "Isso! Fato → get.",
          correction: "A resposta é **get**. Fato → get.",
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
            ["If you heat water,", "it boils."],
            ["If you drop glass,", "it breaks."],
            ["If I drink coffee at night,", "I can't sleep."],
            ["If it rains,", "the grass gets wet."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Fatos gerais.",
          correction: "Esse par não combina. If you heat water, = it boils. · If you drop glass, = it breaks. · If I drink coffee at night, = I can't sleep. · If it rains, = the grass gets wet..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I eat too much, I feel sick.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm219S5.mp3"),
          options: [
            "If I eat too much, I feel sick.",
            "If I eat too much, I'll feel sick.",
            "If I eat too fast, I feel sick.",
          ],
          correctAnswer: "If I eat too much, I feel sick.",
          hint: "Escute feel / I'll feel e much / fast.",
          explanation: "Ótimo ouvido! “If I eat too much, I feel sick.”",
          correction: "A frase é **If I eat too much, I feel sick.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se você aperta este botão, a porta abre.",
          answer: ["If", "you", "press", "this", "button,", "the", "door", "opens"],
          bank: [
            "If",
            "you",
            "press",
            "this",
            "button,",
            "the",
            "door",
            "opens",
            "will",
            "open",
          ],
          hint: HINT,
          explanation: "Perfeito! “If you press this button, the door opens.” Fato → presente + presente.",
          correction: "O certo é **If you press this button, the door opens.** Fato → presente + presente.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Water ",
          after: " at 100 degrees if you heat it.",
          options: ["boil", "will boils", "boils"],
          correctAnswer: "boils",
          hint: HINT,
          explanation: "Isso aí! Fato → boils.",
          correction: "Quase! Fato → **boils**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If my son ",
          after: " (not / sleep) well, he gets angry.",
          answer: "does not sleep",
          instruction: "Type both words, without contractions.",
          hint: HINT,
          explanation: "Isso! Negativa → does not sleep.",
          correction: "A resposta é **does not sleep**. Negativa → does not sleep.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If you don't use it, you lose it.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm219S9.mp3"),
          options: [
            "If you don't use it, you'll lose it.",
            "If you don't use it, you lose it.",
            "If you don't need it, you lose it.",
          ],
          correctAnswer: "If you don't use it, you lose it.",
          hint: "Escute lose / you'll lose e use / need.",
          explanation: "Ótimo ouvido! “If you don't use it, you lose it.”",
          correction: "A frase é **If you don't use it, you lose it.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If people ",
          after: " exercise, they get stronger.",
          options: ["will do", "do", "did"],
          correctAnswer: "do",
          hint: HINT,
          explanation: "Isso aí! Fato → do. Lição completa! 🎉",
          correction: "Quase! Fato → **do**.",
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

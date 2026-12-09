import createLessonScreen from "../../LessonScreen";

// Comparatives & superlatives (advanced) (B1-B2), aula 2 (Much, far, a bit, slightly): intensificar ou suavizar.
// Set 28 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Para aumentar a diferença**: much / far / a lot + comparativo (much cheaper). Para diminuir: a bit / a little / slightly (a bit bigger).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This one is ",
          after: " cheaper. It's half the price!",
          options: ["very", "more", "much"],
          correctAnswer: "much",
          hint: HINT,
          explanation: "Isso aí! Grande diferença → much.",
          correction: "Quase! Grande diferença → **much**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The blue shirt is ",
          after: " bigger than the red one. Almost the same.",
          options: ["far", "slightly", "a lot"],
          correctAnswer: "slightly",
          hint: HINT,
          explanation: "Isso aí! Pequena diferença → slightly.",
          correction: "Quase! Pequena diferença → **slightly**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Flying is ",
          after: " faster than driving.",
          answer: "far",
          instruction: "A big difference. Starts with f.",
          hint: HINT,
          explanation: "Isso! far faster.",
          correction: "A resposta é **far**. far faster.",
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
            ["much bigger", "muito maior"],
            ["a bit bigger", "um pouco maior"],
            ["far better", "muito melhor"],
            ["slightly older", "ligeiramente mais velho"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Intensificadores.",
          correction: "Esse par não combina. much bigger = muito maior · a bit bigger = um pouco maior · far better = muito melhor · slightly older = ligeiramente mais velho.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The new apartment is a lot bigger than the old one.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm300S5.mp3"),
          options: [
            "The new apartment is a bit bigger than the old one.",
            "The new apartment is a lot smaller than the old one.",
            "The new apartment is a lot bigger than the old one.",
          ],
          correctAnswer: "The new apartment is a lot bigger than the old one.",
          hint: "Escute a lot / a bit e bigger / smaller.",
          explanation: "Ótimo ouvido! “The new apartment is a lot bigger than the old one.”",
          correction: "A frase é **The new apartment is a lot bigger than the old one.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Hoje está um pouco mais frio.",
          answer: ["It's", "a", "bit", "colder", "today"],
          bank: ["It's", "a", "bit", "colder", "today", "very", "more"],
          hint: HINT,
          explanation: "Perfeito! “It's a bit colder today.” a bit + comparativo.",
          correction: "O certo é **It's a bit colder today.** a bit + comparativo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This test was ",
          after: " easier than the last one.",
          options: ["far", "very", "too"],
          correctAnswer: "far",
          hint: HINT,
          explanation: "Isso aí! Não use very com comparativo → far easier.",
          correction: "Quase! Não use very com comparativo → **far** easier.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The beach is ",
          after: " busier on weekends.",
          answer: "much",
          instruction: "A big difference. Starts with m.",
          hint: HINT,
          explanation: "Isso! much busier.",
          correction: "A resposta é **much**. much busier.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Your English is much better than you think.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm300S9.mp3"),
          options: [
            "Your English is a bit better than you think.",
            "Your English is much better than you think.",
            "Your English is much better than I think.",
          ],
          correctAnswer: "Your English is much better than you think.",
          hint: "Escute much / a bit e you / I.",
          explanation: "Ótimo ouvido! “Your English is much better than you think.”",
          correction: "A frase é **Your English is much better than you think.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I feel ",
          after: " better today, but I'm still tired.",
          options: ["much more", "a little", "very"],
          correctAnswer: "a little",
          hint: HINT,
          explanation: "Isso aí! Pequena melhora → a little. Lição completa! 🎉",
          correction: "Quase! Pequena melhora → **a little**.",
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

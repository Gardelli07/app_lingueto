import createLessonScreen from "../../LessonScreen";

// Gerunds & infinitives (B1-B2), aula 1 (Verb + -ing): enjoy, avoid, finish, mind, suggest.
// Set 26 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Depois de enjoy, avoid, finish, mind, suggest, keep, miss, practise, can't stand use -ing: I enjoy cooking. Would you mind opening the window?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I enjoy ",
          after: " for my family.",
          options: ["cook", "cooking", "to cook"],
          correctAnswer: "cooking",
          hint: HINT,
          explanation: "Isso aí! enjoy + -ing.",
          correction: "Quase! enjoy + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Would you mind ",
          after: " the window?",
          options: ["to open", "open", "opening"],
          correctAnswer: "opening",
          hint: HINT,
          explanation: "Isso aí! mind + -ing.",
          correction: "Quase! mind + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Have you finished ",
          after: " (read) that book?",
          answer: "reading",
          hint: HINT,
          explanation: "Isso! finish + reading.",
          correction: "A resposta é **reading**. finish + reading.",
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
            ["enjoy", "gostar de (+ -ing)"],
            ["avoid", "evitar (+ -ing)"],
            ["finish", "terminar (+ -ing)"],
            ["suggest", "sugerir (+ -ing)"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Verbos + -ing.",
          correction: "Esse par não combina. enjoy = gostar de (+ -ing) · avoid = evitar (+ -ing) · finish = terminar (+ -ing) · suggest = sugerir (+ -ing).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I really miss living near the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm285S5.mp3"),
          options: [
            "I really miss to live near the beach.",
            "I really miss living near the beach.",
            "I really miss living near the city.",
          ],
          correctAnswer: "I really miss living near the beach.",
          hint: "Escute living / to live e beach / city.",
          explanation: "Ótimo ouvido! “I really miss living near the beach.”",
          correction: "A frase é **I really miss living near the beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela sugeriu ir ao shopping.",
          answer: ["She", "suggested", "going", "to", "the", "mall"],
          bank: ["She", "suggested", "going", "to", "the", "mall", "go", "to go"],
          hint: HINT,
          explanation: "Perfeito! “She suggested going to the mall.” suggest + -ing.",
          correction: "O certo é **She suggested going to the mall.** suggest + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Try to avoid ",
          after: " in the sun at midday.",
          options: ["to stay", "stay", "staying"],
          correctAnswer: "staying",
          hint: HINT,
          explanation: "Isso aí! avoid + -ing.",
          correction: "Quase! avoid + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He keeps ",
          after: " (call) me at night!",
          answer: "calling",
          hint: HINT,
          explanation: "Isso! keep + calling.",
          correction: "A resposta é **calling**. keep + calling.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Do you mind waiting a few minutes?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm285S9.mp3"),
          options: [
            "Do you mind waiting a few minutes?",
            "Do you mind to wait a few minutes?",
            "Do you mind waiting a few hours?",
          ],
          correctAnswer: "Do you mind waiting a few minutes?",
          hint: "Escute waiting / to wait e minutes / hours.",
          explanation: "Ótimo ouvido! “Do you mind waiting a few minutes?”",
          correction: "A frase é **Do you mind waiting a few minutes?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I can't stand ",
          after: " in long lines.",
          options: ["to waiting", "wait", "waiting"],
          correctAnswer: "waiting",
          hint: HINT,
          explanation: "Isso aí! can't stand + -ing. Lição completa! 🎉",
          correction: "Quase! can't stand + -ing.",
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

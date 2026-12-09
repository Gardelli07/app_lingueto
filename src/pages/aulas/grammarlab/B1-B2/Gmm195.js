import createLessonScreen from "../../LessonScreen";

// Ability & permission (B1-B2), aula 4 (Managed to): conseguiu numa situação específica.
// Set 12 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Numa situação específica no passado, com esforço**: managed to (ou was able to), não *could*. We managed to catch the last train.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The traffic was terrible, but we ",
          after: " catch the train.",
          options: ["managed to", "could", "can"],
          correctAnswer: "managed to",
          hint: HINT,
          explanation: "Isso aí! Situação específica → managed to.",
          correction: "Quase! Situação específica → **managed to**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "After hours of trying, he ",
          after: " to open the box.",
          options: ["could", "can", "managed"],
          correctAnswer: "managed",
          hint: HINT,
          explanation: "Isso aí! Com esforço → managed to.",
          correction: "Quase! Com esforço → **managed** to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Did you ",
          after: " (manage) to find the hotel?",
          answer: "manage",
          hint: HINT,
          explanation: "Isso! Did you + manage to…?",
          correction: "A resposta é **manage**. Did you + manage to…?",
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
            ["managed to", "conseguiu (com esforço)"],
            ["didn't manage to", "não conseguiu"],
            ["was able to", "conseguiu"],
            ["couldn't", "não conseguiu / não sabia"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Conseguir no passado.",
          correction: "Esse par não combina. managed to = conseguiu (com esforço) · didn't manage to = não conseguiu · was able to = conseguiu · couldn't = não conseguiu / não sabia.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We managed to get tickets for the concert.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm195S5.mp3"),
          options: [
            "We didn't manage to get tickets for the concert.",
            "We managed to get tickets for the concert.",
            "We managed to get tickets for the game.",
          ],
          correctAnswer: "We managed to get tickets for the concert.",
          hint: "Escute managed / didn't manage e concert / game.",
          explanation: "Ótimo ouvido! “We managed to get tickets for the concert.”",
          correction: "A frase é **We managed to get tickets for the concert.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela conseguiu passar na prova.",
          answer: ["She", "managed", "to", "pass", "the", "exam"],
          bank: ["She", "managed", "to", "pass", "the", "exam", "could", "passed"],
          hint: HINT,
          explanation: "Perfeito! “She managed to pass the exam.” Situação específica.",
          correction: "O certo é **She managed to pass the exam.** Situação específica.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The fire was big, but everyone ",
          after: " escape.",
          options: ["managed to", "could", "can"],
          correctAnswer: "managed to",
          hint: HINT,
          explanation: "Isso aí! Situação específica → managed to.",
          correction: "Quase! Situação específica → **managed to**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I didn't ",
          after: " (manage) to call her before she left.",
          answer: "manage",
          hint: HINT,
          explanation: "Isso! didn't + manage to.",
          correction: "A resposta é **manage**. didn't + manage to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "How did you manage to do it?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm195S9.mp3"),
          options: [
            "How did you manage to fix it?",
            "How did you manage to do it?",
            "Why did you manage to do it?",
          ],
          correctAnswer: "How did you manage to do it?",
          hint: "Escute How / Why e do / fix.",
          explanation: "Ótimo ouvido! “How did you manage to do it?”",
          correction: "A frase é **How did you manage to do it?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I couldn't find a taxi, but I ",
          after: " get a bus.",
          options: ["could managed", "can", "was able to"],
          correctAnswer: "was able to",
          hint: HINT,
          explanation: "Isso aí! Situação específica → was able to (= managed to). Lição completa! 🎉",
          correction: "Quase! Situação específica → **was able to** (= managed to).",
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

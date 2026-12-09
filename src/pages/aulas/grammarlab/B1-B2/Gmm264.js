import createLessonScreen from "../../LessonScreen";

// Reported speech: statements (B1-B2), aula 5 (Reporting verbs): explain, promise, admit, mention.
// Set 22 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Verbos de relato**: explain (explicar) · promise (prometer) · admit (admitir) · mention (mencionar) · complain (reclamar) · agree (concordar). He admitted (that) he had made a mistake.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " that he had made a mistake.",
          options: ["told", "said me", "admitted"],
          correctAnswer: "admitted",
          hint: HINT,
          explanation: "Isso aí! Admitir → admitted.",
          correction: "Quase! Admitir → **admitted**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She ",
          after: " to call me every day.",
          options: ["promised", "explained", "mentioned"],
          correctAnswer: "promised",
          hint: HINT,
          explanation: "Isso aí! Prometer → promised.",
          correction: "Quase! Prometer → **promised**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The teacher ",
          after: " that the test was on Friday. (passado de explain)",
          answer: "explained",
          hint: HINT,
          explanation: "Isso! explained.",
          correction: "A resposta é **explained**. explained.",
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
            ["explain", "explicar"],
            ["promise", "prometer"],
            ["admit", "admitir"],
            ["mention", "mencionar"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Verbos de relato.",
          correction: "Esse par não combina. explain = explicar · promise = prometer · admit = admitir · mention = mencionar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She mentioned that she was looking for a new job.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm264S5.mp3"),
          options: [
            "She admitted that she was looking for a new job.",
            "She mentioned that she was looking for a new job.",
            "She mentioned that she was looking for a new house.",
          ],
          correctAnswer: "She mentioned that she was looking for a new job.",
          hint: "Escute mentioned / admitted e job / house.",
          explanation: "Ótimo ouvido! “She mentioned that she was looking for a new job.”",
          correction: "A frase é **She mentioned that she was looking for a new job.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele prometeu que ia ajudar.",
          answer: ["He", "promised", "that", "he", "would", "help"],
          bank: ["He", "promised", "that", "he", "would", "help", "will", "told"],
          hint: HINT,
          explanation: "Perfeito! “He promised that he would help.” promised + would.",
          correction: "O certo é **He promised that he would help.** promised + would.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The customer ",
          after: " that the room was too small.",
          options: ["complained", "promised", "agreed"],
          correctAnswer: "complained",
          hint: HINT,
          explanation: "Isso aí! Reclamar → complained.",
          correction: "Quase! Reclamar → **complained**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We all ",
          after: " that it was a good idea. (passado de agree)",
          answer: "agreed",
          hint: HINT,
          explanation: "Isso! agreed.",
          correction: "A resposta é **agreed**. agreed.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He explained that the flight had been cancelled.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm264S9.mp3"),
          options: [
            "He explained that the flight had been delayed.",
            "He admitted that the flight had been cancelled.",
            "He explained that the flight had been cancelled.",
          ],
          correctAnswer: "He explained that the flight had been cancelled.",
          hint: "Escute cancelled / delayed e explained / admitted.",
          explanation: "Ótimo ouvido! “He explained that the flight had been cancelled.”",
          correction: "A frase é **He explained that the flight had been cancelled.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She ",
          after: " that she had eaten the last cookie.",
          options: ["admitted", "promised", "mentioned to"],
          correctAnswer: "admitted",
          hint: HINT,
          explanation: "Isso aí! Confessar → admitted. Lição completa! 🎉",
          correction: "Quase! Confessar → **admitted**.",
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

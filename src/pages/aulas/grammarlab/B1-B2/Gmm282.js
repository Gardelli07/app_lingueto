import createLessonScreen from "../../LessonScreen";

// Non-defining relative clauses (B1-B2), aula 4 (Defining or non-defining?): essencial × extra · vírgulas.
// Set 25 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Definidora (sem vírgula)**: diz qual — The students who passed got a prize (só os que passaram). Não definidora (com vírgulas): informação extra — The students, who passed, got a prize (todos passaram).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "(Só alguns passaram.) The students ",
          after: " passed got a prize.",
          options: [", who", "who", ", which"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Informação essencial → sem vírgula: who.",
          correction: "Quase! Informação essencial → sem vírgula: **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "(Todos passaram.) The students",
          after: " passed, got a prize.",
          options: ["who", "that", ", who"],
          correctAnswer: ", who",
          hint: HINT,
          explanation: "Isso aí! Informação extra → com vírgulas: , who.",
          correction: "Quase! Informação extra → com vírgulas: **, who**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My father",
          after: " is 70, still works. (só existe um pai)",
          options: ["who", ", who", "that"],
          correctAnswer: ", who",
          hint: HINT,
          explanation: "Isso aí! Informação extra → , who (com vírgulas).",
          correction: "Quase! Informação extra → **, who** (com vírgulas).",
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
            ["sem vírgula", "informação essencial"],
            ["com vírgulas", "informação extra"],
            ["that", "só sem vírgula"],
            ["which", "com ou sem vírgula"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap an item, then its rule.",
          hint: HINT,
          explanation: "Mandou bem! Definidora × não definidora.",
          correction: "Esse par não combina. sem vírgula = informação essencial · com vírgulas = informação extra · that = só sem vírgula · which = com ou sem vírgula.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My sister who lives in Boston is a nurse.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm282S5.mp3"),
          options: [
            "My sister, who lives in Boston, is a nurse.",
            "My sister who lives in Boston is a teacher.",
            "My sister who lives in Boston is a nurse.",
          ],
          correctAnswer: "My sister who lives in Boston is a nurse.",
          hint: "Escute a pausa (vírgulas) e nurse / teacher.",
          explanation: "Ótimo ouvido! “My sister who lives in Boston is a nurse.”",
          correction: "A frase é **My sister who lives in Boston is a nurse.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The Eiffel Tower, ",
          after: " is in Paris, is 330 metres tall.",
          answer: "which",
          instruction: "Note the commas.",
          hint: HINT,
          explanation: "Isso! Com vírgulas → which.",
          correction: "A resposta é **which**. Com vírgulas → which.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O livro que você me emprestou é ótimo.",
          answer: ["The", "book", "that", "you", "lent", "me", "is", "great"],
          bank: [
            "The",
            "book",
            "that",
            "you",
            "lent",
            "me",
            "is",
            "great",
            "which,",
            "lend",
          ],
          hint: HINT,
          explanation: "Perfeito! “The book that you lent me is great.” Essencial → sem vírgula.",
          correction: "O certo é **The book that you lent me is great.** Essencial → sem vírgula.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Brazil, ",
          after: " is in South America, is huge.",
          options: ["which", "that", "what"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! Com vírgulas → which, nunca that.",
          correction: "Quase! Com vírgulas → **which**, nunca that.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The hotel, which is near the beach, is very expensive.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm282S9.mp3"),
          options: [
            "The hotel which is near the beach is very cheap.",
            "The hotel, which is near the beach, is very expensive.",
            "The hotel, which is near the airport, is very expensive.",
          ],
          correctAnswer: "The hotel, which is near the beach, is very expensive.",
          hint: "Escute beach / airport e expensive / cheap.",
          explanation: "Ótimo ouvido! “The hotel, which is near the beach, is very expensive.”",
          correction: "A frase é **The hotel, which is near the beach, is very expensive.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "My mom, ",
          after: " is a nurse, works nights.",
          answer: "who",
          instruction: "A person. Note the commas.",
          hint: HINT,
          explanation: "Isso! Na não definidora o pronome não pode sair: who. Lição completa! 🎉",
          correction: "A resposta é **who**. Na não definidora o pronome não pode sair: who.",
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

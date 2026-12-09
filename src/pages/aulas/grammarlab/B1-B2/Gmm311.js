import createLessonScreen from "../../LessonScreen";

// Quantifiers (B1-B2), aula 6 (All, both, neither, none of): grupos de pessoas e coisas.
// Set 29 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "all (of) = todos · both (of) = os dois · neither of = nenhum dos dois · none of = nenhum (de 3+) · either = qualquer um dos dois.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " of them came. They both stayed home.",
          options: ["Neither", "Both", "All"],
          correctAnswer: "Neither",
          hint: HINT,
          explanation: "Isso aí! Nenhum dos dois → Neither.",
          correction: "Quase! Nenhum dos dois → **Neither**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I have two brothers. ",
          after: " of them live in Florida.",
          options: ["All", "Both", "None"],
          correctAnswer: "Both",
          hint: HINT,
          explanation: "Isso aí! Os dois → Both.",
          correction: "Quase! Os dois → **Both**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "",
          after: " of my friends speak English. (todos)",
          answer: "All",
          hint: HINT,
          explanation: "Isso! All of.",
          correction: "A resposta é **All**. All of.",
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
            ["all of them", "todos eles"],
            ["both of them", "os dois"],
            ["neither of them", "nenhum dos dois"],
            ["none of them", "nenhum deles (3+)"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! All, both, neither, none.",
          correction: "Esse par não combina. all of them = todos eles · both of them = os dois · neither of them = nenhum dos dois · none of them = nenhum deles (3+).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "None of the restaurants were open.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm311S5.mp3"),
          options: [
            "All of the restaurants were open.",
            "None of the stores were open.",
            "None of the restaurants were open.",
          ],
          correctAnswer: "None of the restaurants were open.",
          hint: "Escute None / All e restaurants / stores.",
          explanation: "Ótimo ouvido! “None of the restaurants were open.”",
          correction: "A frase é **None of the restaurants were open.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós dois gostamos de praia.",
          answer: ["Both", "of", "us", "like", "the", "beach"],
          bank: ["Both", "of", "us", "like", "the", "beach", "Neither", "we"],
          hint: HINT,
          explanation: "Perfeito! “Both of us like the beach.” Both of us.",
          correction: "O certo é **Both of us like the beach.** Both of us.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I invited five friends, but ",
          after: " of them came.",
          options: ["none", "neither", "both"],
          correctAnswer: "none",
          hint: HINT,
          explanation: "Isso aí! 3+ → none.",
          correction: "Quase! 3+ → **none**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You can take ",
          after: " bus. Both go downtown. (qualquer um dos dois)",
          answer: "either",
          hint: HINT,
          explanation: "Isso! either bus.",
          correction: "A resposta é **either**. either bus.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Both of my parents are teachers.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm311S9.mp3"),
          options: [
            "Neither of my parents are teachers.",
            "Both of my parents are teachers.",
            "Both of my parents are doctors.",
          ],
          correctAnswer: "Both of my parents are teachers.",
          hint: "Escute Both / Neither e teachers / doctors.",
          explanation: "Ótimo ouvido! “Both of my parents are teachers.”",
          correction: "A frase é **Both of my parents are teachers.** Use o botão 0.5× para ouvir de novo.",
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
          after: " the students passed the exam. Everyone!",
          options: ["Both", "All", "None of"],
          correctAnswer: "All",
          hint: HINT,
          explanation: "Isso aí! Todos → All. Lição completa! 🎉",
          correction: "Quase! Todos → **All**.",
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

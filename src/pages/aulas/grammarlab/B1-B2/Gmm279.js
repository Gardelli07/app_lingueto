import createLessonScreen from "../../LessonScreen";

// Non-defining relative clauses (B1-B2), aula 1 (Extra information): vírgulas + informação extra.
// Set 25 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Oração não definidora = informação extra, entre vírgulas. Sem ela a frase continua clara: My brother, who lives in Paris, is a chef. O pronome nunca pode sair.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My brother, ",
          after: " lives in Paris, is a chef.",
          options: ["which", "that", "who"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa + vírgulas → who.",
          correction: "Quase! Pessoa + vírgulas → **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Mrs. Lopez, ",
          after: " is my neighbour, has three cats.",
          options: ["who", "that", "which"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa → who (nunca that).",
          correction: "Quase! Pessoa → **who** (nunca that).",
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
          after: " is 60, still runs every day.",
          answer: "who",
          hint: HINT,
          explanation: "Isso! Pessoa → who.",
          correction: "A resposta é **who**. Pessoa → who.",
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
            ["My dad,", "who is a teacher, loves books."],
            ["Miami,", "which is in Florida, is hot."],
            ["Our guide,", "who spoke Spanish, was great."],
            ["The Titanic,", "which sank in 1912, was huge."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Informação extra.",
          correction: "Esse par não combina. My dad, = who is a teacher, loves books. · Miami, = which is in Florida, is hot. · Our guide, = who spoke Spanish, was great. · The Titanic, = which sank in 1912, was huge..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My best friend, who lives in Tampa, is getting married.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm279S5.mp3"),
          options: [
            "My best friend, who lives in Tampa, is getting divorced.",
            "My best friend, who lives in Orlando, is getting married.",
            "My best friend, who lives in Tampa, is getting married.",
          ],
          correctAnswer: "My best friend, who lives in Tampa, is getting married.",
          hint: "Escute married / divorced e Tampa / Orlando.",
          explanation: "Ótimo ouvido! “My best friend, who lives in Tampa, is getting married.”",
          correction: "A frase é **My best friend, who lives in Tampa, is getting married.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Meu chefe, que é muito simpático, me deu um aumento.",
          answer: [
            "My",
            "boss,",
            "who",
            "is",
            "very",
            "nice,",
            "gave",
            "me",
            "a",
            "raise",
          ],
          bank: [
            "My",
            "boss,",
            "who",
            "is",
            "very",
            "nice,",
            "gave",
            "me",
            "a",
            "raise",
            "that",
            "which",
          ],
          hint: HINT,
          explanation: "Perfeito! “My boss, who is very nice, gave me a raise.” who + vírgulas.",
          correction: "O certo é **My boss, who is very nice, gave me a raise.** who + vírgulas.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Mark Twain, ",
          after: " wrote Tom Sawyer, was born in 1835.",
          options: ["which", "who", "that"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa → who.",
          correction: "Quase! Pessoa → **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Our teacher, who ",
          after: " (be) from Canada, speaks French. (presente)",
          answer: "is",
          hint: HINT,
          explanation: "Isso! who + is.",
          correction: "A resposta é **is**. who + is.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My grandparents, who are in their eighties, still travel a lot.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm279S9.mp3"),
          options: [
            "My grandparents, who are in their eighties, still travel a lot.",
            "My grandparents, who are in their seventies, still travel a lot.",
            "My grandparents, who are in their eighties, still work a lot.",
          ],
          correctAnswer: "My grandparents, who are in their eighties, still travel a lot.",
          hint: "Escute eighties / seventies e travel / work.",
          explanation: "Ótimo ouvido! “My grandparents, who are in their eighties, still travel a lot.”",
          correction: "A frase é **My grandparents, who are in their eighties, still travel a lot.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My sister, ",
          after: " is a nurse, works nights.",
          options: ["that", "who", "which"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa + vírgulas → who (nunca that). Lição completa! 🎉",
          correction: "Quase! Pessoa + vírgulas → **who** (nunca that).",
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

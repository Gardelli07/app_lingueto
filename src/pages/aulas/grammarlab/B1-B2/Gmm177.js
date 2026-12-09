import createLessonScreen from "../../LessonScreen";

// Narrative tenses (B1-B2), aula 5 (Linking a story): first, then, suddenly, eventually, in the end.
// Set 9 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Conectores de história**: first, then, after that (sequência) · suddenly (de repente) · meanwhile (enquanto isso) · eventually / in the end (no fim).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We were having dinner when, ",
          after: ", the lights went out.",
          options: ["suddenly", "eventually", "first"],
          correctAnswer: "suddenly",
          hint: HINT,
          explanation: "Isso aí! De repente → suddenly.",
          correction: "Quase! De repente → **suddenly**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We waited for hours and, ",
          after: ", the bus arrived.",
          options: ["first", "suddenly", "eventually"],
          correctAnswer: "eventually",
          hint: HINT,
          explanation: "Isso aí! Finalmente, depois de muito tempo → eventually.",
          correction: "Quase! Finalmente, depois de muito tempo → **eventually**.",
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
          after: " (primeiro), we went to the museum. Then we had lunch.",
          answer: "First",
          hint: HINT,
          explanation: "Isso! Primeiro → First.",
          correction: "A resposta é **First**. Primeiro → First.",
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
            ["suddenly", "de repente"],
            ["meanwhile", "enquanto isso"],
            ["eventually", "por fim"],
            ["after that", "depois disso"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Conectores de história.",
          correction: "Esse par não combina. suddenly = de repente · meanwhile = enquanto isso · eventually = por fim · after that = depois disso.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "In the end, everything was fine.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm177S5.mp3"),
          options: [
            "At the end, everything was fine.",
            "In the end, everything was fine.",
            "In the end, everyone was fine.",
          ],
          correctAnswer: "In the end, everything was fine.",
          hint: "Escute In the end ou At the end, e everything / everyone.",
          explanation: "Ótimo ouvido! “In the end, everything was fine.”",
          correction: "A frase é **In the end, everything was fine.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Enquanto isso, a polícia estava chegando.",
          answer: ["Meanwhile,", "the", "police", "were", "arriving"],
          bank: [
            "Meanwhile,",
            "the",
            "police",
            "were",
            "arriving",
            "was",
            "arrived",
          ],
          hint: HINT,
          explanation: "Perfeito! “Meanwhile, the police were arriving.” Meanwhile = enquanto isso.",
          correction: "O certo é **Meanwhile, the police were arriving.** Meanwhile = enquanto isso.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I knocked on the door. ",
          after: ", someone opened it.",
          options: ["Meanwhile", "After a while", "First"],
          correctAnswer: "After a while",
          hint: HINT,
          explanation: "Isso aí! Depois de um tempo → After a while.",
          correction: "Quase! Depois de um tempo → **After a while**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We got lost, but in the ",
          after: " we found the hotel.",
          answer: "end",
          hint: HINT,
          explanation: "Isso! in the end = no fim.",
          correction: "A resposta é **end**. in the end = no fim.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "As soon as I saw her, I knew something was wrong.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm177S9.mp3"),
          options: [
            "As soon as I saw her, I knew something was wrong.",
            "As soon as I saw him, I knew something was wrong.",
            "As soon as I saw her, I knew nothing was wrong.",
          ],
          correctAnswer: "As soon as I saw her, I knew something was wrong.",
          hint: "Escute her / him e something / nothing.",
          explanation: "Ótimo ouvido! “As soon as I saw her, I knew something was wrong.”",
          correction: "A frase é **As soon as I saw her, I knew something was wrong.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "First we booked the tickets, and ",
          after: " we packed.",
          options: ["meanwhile", "suddenly", "then"],
          correctAnswer: "then",
          hint: HINT,
          explanation: "Isso aí! Sequência → then. Lição completa! 🎉",
          correction: "Quase! Sequência → **then**.",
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

import createLessonScreen from "../../LessonScreen";

// Verb patterns (B1-B2), aula 4 (Let + someone + verb): deixar / permitir.
// Set 27 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**let + pessoa + verbo (sem to) = deixar, permitir**: My parents let me go. Let me help you.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My parents let me ",
          after: " to the party.",
          options: ["to go", "going", "go"],
          correctAnswer: "go",
          hint: HINT,
          explanation: "Isso aí! let + me + go (sem to).",
          correction: "Quase! let + me + **go** (sem to).",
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
          after: " me help you with that.",
          options: ["Let", "Make", "Allow"],
          correctAnswer: "Let",
          hint: HINT,
          explanation: "Isso aí! Oferecer ajuda → Let me help.",
          correction: "Quase! Oferecer ajuda → **Let** me help.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The hotel let us ",
          after: " (check) in early.",
          answer: "check",
          hint: HINT,
          explanation: "Isso! let + us + check.",
          correction: "A resposta é **check**. let + us + check.",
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
            ["Let me see.", "Deixa eu ver."],
            ["Let me know.", "Me avisa."],
            ["Let him go.", "Deixa ele ir."],
            ["Let's go!", "Vamos!"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Let.",
          correction: "Esse par não combina. Let me see. = Deixa eu ver. · Let me know. = Me avisa. · Let him go. = Deixa ele ir. · Let's go! = Vamos!.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They didn't let us take photos inside.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm295S5.mp3"),
          options: [
            "They let us take photos inside.",
            "They didn't let us take photos inside.",
            "They didn't let us take food inside.",
          ],
          correctAnswer: "They didn't let us take photos inside.",
          hint: "Escute didn't let / let e photos / food.",
          explanation: "Ótimo ouvido! “They didn't let us take photos inside.”",
          correction: "A frase é **They didn't let us take photos inside.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Me avisa se você precisar de algo.",
          answer: ["Let", "me", "know", "if", "you", "need", "anything"],
          bank: [
            "Let",
            "me",
            "know",
            "if",
            "you",
            "need",
            "anything",
            "to",
            "Make",
          ],
          hint: HINT,
          explanation: "Perfeito! “Let me know if you need anything.” Let me know.",
          correction: "O certo é **Let me know if you need anything.** Let me know.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Will your boss let you ",
          after: " from home?",
          options: ["working", "to work", "work"],
          correctAnswer: "work",
          hint: HINT,
          explanation: "Isso aí! let + you + work.",
          correction: "Quase! let + you + **work**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Please let me ",
          after: " (pay) for dinner.",
          answer: "pay",
          hint: HINT,
          explanation: "Isso! let + me + pay.",
          correction: "A resposta é **pay**. let + me + pay.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Let me show you around Miami.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm295S9.mp3"),
          options: [
            "Let me show you around Miami.",
            "Let me show you around Orlando.",
            "Let me take you around Miami.",
          ],
          correctAnswer: "Let me show you around Miami.",
          hint: "Escute Miami / Orlando e show / take.",
          explanation: "Ótimo ouvido! “Let me show you around Miami.”",
          correction: "A frase é **Let me show you around Miami.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My dad never lets me ",
          after: " his car.",
          options: ["drive", "to drive", "driving"],
          correctAnswer: "drive",
          hint: HINT,
          explanation: "Isso aí! let + me + drive. Lição completa! 🎉",
          correction: "Quase! let + me + **drive**.",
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

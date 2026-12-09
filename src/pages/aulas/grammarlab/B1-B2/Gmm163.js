import createLessonScreen from "../../LessonScreen";

// Present perfect continuous (B1-B2), aula 5 (Simple or continuous?): quantidade / resultado × duração / atividade.
// Set 7 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Quantidade / resultado (how many, 3 emails) → present perfect simple: I've written 3 emails. Duração / atividade (all day, how long) → continuous: I've been writing all day.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " three emails this morning.",
          options: ["have been writing", "am writing", "have written"],
          correctAnswer: "have written",
          hint: HINT,
          explanation: "Isso aí! Quantidade (three emails) → have written.",
          correction: "Quase! Com quantidade, use o simple: **have written**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " emails all morning.",
          options: ["have been writing", "have written", "wrote"],
          correctAnswer: "have been writing",
          hint: HINT,
          explanation: "Mandou bem! Duração (all morning) → have been writing.",
          correction: "Quase! all morning = duração → continuous.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She has ",
          after: " (read) four books this month.",
          answer: "read",
          hint: HINT,
          explanation: "Isso! Quantidade → has read.",
          correction: "A resposta é **read** (particípio de read).",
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
            ["I've painted two rooms.", "resultado: quantos"],
            ["I've been painting all day.", "duração: quanto tempo"],
            ["I've read the book.", "terminei"],
            ["I've been reading the book.", "ainda estou lendo"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Perfeito! Simple = resultado · continuous = atividade.",
          correction: "Esse par não combina. painted two rooms = resultado · been painting all day = duração.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "How many cups of coffee have you had today?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm163S5.mp3"),
          options: [
            "How long have you been having coffee today?",
            "How many cups of coffee have you had today?",
            "How many cups of tea have you had today?",
          ],
          correctAnswer: "How many cups of coffee have you had today?",
          hint: "Escute How many ou How long, e coffee ou tea.",
          explanation: "Ótimo ouvido! How many → present perfect simple.",
          correction: "A frase é **How many cups of coffee have you had today?** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu limpei a casa toda. (terminei)",
          answer: ["I've", "cleaned", "the", "whole", "house"],
          bank: ["I've", "cleaned", "the", "whole", "house", "been", "cleaning"],
          hint: HINT,
          explanation: "Muito bem! Terminou → I've cleaned.",
          correction: "O certo é **I've cleaned the whole house.** Resultado → simple.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How long ",
          after: " for this company?",
          options: [
            "have you been working",
            "have you worked out",
            "did you work now",
          ],
          correctAnswer: "have you been working",
          hint: HINT,
          explanation: "Isso aí! How long → have you been working.",
          correction: "Quase! Duração → **have you been working**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We've ",
          after: " (visit) five countries so far.",
          answer: "visited",
          hint: HINT,
          explanation: "Isso! Quantidade → visited.",
          correction: "A resposta é **visited**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I've been reading this book for weeks.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm163S9.mp3"),
          options: [
            "I've read this book twice.",
            "I've been reading this book for days.",
            "I've been reading this book for weeks.",
          ],
          correctAnswer: "I've been reading this book for weeks.",
          hint: "Escute been reading … for weeks ou read … twice.",
          explanation: "Perfeito! Ainda está lendo → been reading.",
          correction: "A frase é **I've been reading this book for weeks.** Use o botão 0.5×.",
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
          after: " the report. Here it is!",
          options: ["has been writing", "has finished", "is finishing"],
          correctAnswer: "has finished",
          hint: HINT,
          explanation: "Mandou bem! Já está pronto → has finished. Lição completa! 🎉",
          correction: "Quase lá! O resultado está pronto → **has finished**.",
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

import createLessonScreen from "../../LessonScreen";

// Comparatives & superlatives (advanced) (B1-B2), aula 1 (Review of forms): -er / more · -est / most · irregulares.
// Set 28 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Curtos**: -er / the -est (cheap → cheaper → the cheapest). Longos: more / the most (expensive → more expensive). Irregulares: good → better → the best · bad → worse → the worst · far → farther/further → the farthest.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This hotel is ",
          after: " than the last one.",
          options: ["more cheap", "cheapest", "cheaper"],
          correctAnswer: "cheaper",
          hint: HINT,
          explanation: "Isso aí! Curto → cheaper.",
          correction: "Quase! Curto → **cheaper**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Miami is ",
          after: " than my hometown.",
          options: ["more expensive", "expensiver", "most expensive"],
          correctAnswer: "more expensive",
          hint: HINT,
          explanation: "Isso aí! Longo → more expensive.",
          correction: "Quase! Longo → **more expensive**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "This is the ",
          after: " (good) pizza in town.",
          answer: "best",
          hint: HINT,
          explanation: "Isso! good → the best.",
          correction: "A resposta é **best**. good → the best.",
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
            ["good", "better · the best"],
            ["bad", "worse · the worst"],
            ["far", "farther · the farthest"],
            ["big", "bigger · the biggest"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap an adjective, then its forms.",
          hint: HINT,
          explanation: "Mandou bem! Irregulares e regulares.",
          correction: "Esse par não combina. good = better · the best · bad = worse · the worst · far = farther · the farthest · big = bigger · the biggest.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Today is the hottest day of the year.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm299S5.mp3"),
          options: [
            "Today is the hotter day of the year.",
            "Today is the hottest day of the month.",
            "Today is the hottest day of the year.",
          ],
          correctAnswer: "Today is the hottest day of the year.",
          hint: "Escute hottest / hotter e year / month.",
          explanation: "Ótimo ouvido! “Today is the hottest day of the year.”",
          correction: "A frase é **Today is the hottest day of the year.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O trânsito hoje está pior do que ontem.",
          answer: ["The", "traffic", "today", "is", "worse", "than", "yesterday"],
          bank: [
            "The",
            "traffic",
            "today",
            "is",
            "worse",
            "than",
            "yesterday",
            "badder",
            "that",
          ],
          hint: HINT,
          explanation: "Perfeito! “The traffic today is worse than yesterday.” bad → worse.",
          correction: "O certo é **The traffic today is worse than yesterday.** bad → worse.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Who is the ",
          after: " person in your family?",
          options: ["funnier", "funniest", "most funny"],
          correctAnswer: "funniest",
          hint: HINT,
          explanation: "Isso aí! -y → funniest.",
          correction: "Quase! -y → **funniest**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Orlando is ",
          after: " (far) from the beach than Miami.",
          answer: "farther",
          instruction: "Comparative. Starts with f.",
          hint: HINT,
          explanation: "Isso! far → farther.",
          correction: "A resposta é **farther**. far → farther.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "This is the worst coffee I've ever had.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm299S9.mp3"),
          options: [
            "This is the worst coffee I've ever had.",
            "This is the best coffee I've ever had.",
            "This is the worst coffee I've ever made.",
          ],
          correctAnswer: "This is the worst coffee I've ever had.",
          hint: "Escute worst / best e had / made.",
          explanation: "Ótimo ouvido! “This is the worst coffee I've ever had.”",
          correction: "A frase é **This is the worst coffee I've ever had.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My English is ",
          after: " than last year.",
          options: ["better", "gooder", "best"],
          correctAnswer: "better",
          hint: HINT,
          explanation: "Isso aí! good → better. Lição completa! 🎉",
          correction: "Quase! good → **better**.",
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

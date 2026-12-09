import createLessonScreen from "../../LessonScreen";

// Phrasal verbs (B1-B2), aula 5 (Three-part phrasal verbs): look forward to, run out of, get along with.
// Set 31 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Três partes**: verbo + 2 partículas, nunca se separam: look forward to (estar ansioso por) · run out of (ficar sem) · get along with (se dar bem com) · come up with (ter uma ideia).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We've run out ",
          after: " milk.",
          options: ["of", "from", "with"],
          correctAnswer: "of",
          hint: HINT,
          explanation: "Isso aí! Ficar sem → run out of.",
          correction: "Quase! Ficar sem → run out **of**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm looking forward ",
          after: " seeing you!",
          options: ["to", "for", "at"],
          correctAnswer: "to",
          hint: HINT,
          explanation: "Isso aí! → look forward to.",
          correction: "Quase! → look forward **to**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Do you get along ",
          after: " your neighbours?",
          answer: "with",
          hint: HINT,
          explanation: "Isso! → get along with.",
          correction: "A resposta é **with**. → get along with.",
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
            ["look forward to", "estar ansioso por"],
            ["run out of", "ficar sem"],
            ["get along with", "se dar bem com"],
            ["come up with", "ter (uma ideia)"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Três partes.",
          correction: "Esse par não combina. look forward to = estar ansioso por · run out of = ficar sem · get along with = se dar bem com · come up with = ter (uma ideia).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We ran out of gas on the highway.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm324S5.mp3"),
          options: [
            "We ran out of money on the highway.",
            "We ran out of gas on the highway.",
            "We ran out of gas on the bridge.",
          ],
          correctAnswer: "We ran out of gas on the highway.",
          hint: "Escute gas / money e highway / bridge.",
          explanation: "Ótimo ouvido! “We ran out of gas on the highway.”",
          correction: "A frase é **We ran out of gas on the highway.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Estou ansioso pelas férias.",
          answer: ["I'm", "looking", "forward", "to", "the", "holidays"],
          bank: ["I'm", "looking", "forward", "to", "the", "holidays", "for", "at"],
          hint: HINT,
          explanation: "Perfeito! “I'm looking forward to the holidays.” look forward to.",
          correction: "O certo é **I'm looking forward to the holidays.** look forward to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She came up ",
          after: " a great idea.",
          options: ["to", "of", "with"],
          correctAnswer: "with",
          hint: HINT,
          explanation: "Isso aí! → came up with.",
          correction: "Quase! → came up **with**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I can't put up ",
          after: " this noise anymore! (tolerar)",
          answer: "with",
          hint: HINT,
          explanation: "Isso! Tolerar → put up with.",
          correction: "A resposta é **with**. Tolerar → put up with.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'm looking forward to meeting your family.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm324S9.mp3"),
          options: [
            "I'm looking forward to meet your family.",
            "I'm looking forward to meeting your family.",
            "I'm looking forward to meeting your friends.",
          ],
          correctAnswer: "I'm looking forward to meeting your family.",
          hint: "Escute meeting / meet e family / friends.",
          explanation: "Ótimo ouvido! “I'm looking forward to meeting your family.”",
          correction: "A frase é **I'm looking forward to meeting your family.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I really get along ",
          after: " my new boss.",
          options: ["with", "to", "of"],
          correctAnswer: "with",
          hint: HINT,
          explanation: "Isso aí! → get along with. Lição completa! 🎉",
          correction: "Quase! → get along **with**.",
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

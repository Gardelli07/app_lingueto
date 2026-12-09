import createLessonScreen from "../../LessonScreen";

// Future continuous & future perfect (B1-B2), aula 4 (By, by the time, before): prazo no futuro.
// Set 11 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "by + momento (by Friday, by 6 p.m.) = até / antes de. By the time + presente, … will have + particípio.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By the time you arrive, we ",
          after: " dinner.",
          options: ["eat", "are eating", "will have eaten"],
          correctAnswer: "will have eaten",
          hint: HINT,
          explanation: "Isso aí! By the time + presente → will have eaten.",
          correction: "Quase! By the time + presente → **will have eaten**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll have finished the report ",
          after: " 5 p.m.",
          options: ["until", "by", "since"],
          correctAnswer: "by",
          hint: HINT,
          explanation: "Isso aí! Prazo → by 5 p.m.",
          correction: "Quase! Prazo → **by** 5 p.m.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "By the time she ",
          after: " (get) here, the film will have started.",
          answer: "gets",
          hint: HINT,
          explanation: "Isso! By the time + presente: gets.",
          correction: "A resposta é **gets**. By the time + presente: gets.",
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
            ["by Friday", "até sexta"],
            ["by the time", "quando / até o momento em que"],
            ["before", "antes de"],
            ["by then", "até lá"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Expressões de prazo.",
          correction: "Esse par não combina. by Friday = até sexta · by the time = quando / até o momento em que · before = antes de · by then = até lá.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By then, everyone will have gone home.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm189S5.mp3"),
          options: [
            "By then, everyone will have gone home.",
            "By then, everyone will be going home.",
            "By then, everyone will have gone out.",
          ],
          correctAnswer: "By then, everyone will have gone home.",
          hint: "Escute will have gone e home / out.",
          explanation: "Ótimo ouvido! “By then, everyone will have gone home.”",
          correction: "A frase é **By then, everyone will have gone home.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Até lá, eu vou ter me mudado.",
          answer: ["By", "then", "I'll", "have", "moved"],
          bank: ["By", "then", "I'll", "have", "moved", "until", "move"],
          hint: HINT,
          explanation: "Perfeito! “By then I'll have moved.” By then + will have.",
          correction: "O certo é **By then I'll have moved.** By then + will have.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The shop will have closed ",
          after: " we get there.",
          options: ["since", "while", "by the time"],
          correctAnswer: "by the time",
          hint: HINT,
          explanation: "Isso aí! by the time we get there.",
          correction: "Quase! **by the time** we get there.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Will they have fixed the car ",
          after: " Monday?",
          answer: "by",
          hint: HINT,
          explanation: "Isso! Prazo → by Monday.",
          correction: "A resposta é **by**. Prazo → by Monday.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By the time you read this, I'll have left.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm189S9.mp3"),
          options: [
            "By the time you read this, I'll be leaving.",
            "By the time you read this, I'll have left.",
            "By the time you see this, I'll have left.",
          ],
          correctAnswer: "By the time you read this, I'll have left.",
          hint: "Escute read / see e have left / be leaving.",
          explanation: "Ótimo ouvido! “By the time you read this, I'll have left.”",
          correction: "A frase é **By the time you read this, I'll have left.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I hope I ",
          after: " the exam by July.",
          options: ["will have passed", "passed", "pass yesterday"],
          correctAnswer: "will have passed",
          hint: HINT,
          explanation: "Isso aí! Até julho → will have passed. Lição completa! 🎉",
          correction: "Quase! Até julho → **will have passed**.",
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

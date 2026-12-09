import createLessonScreen from "../../LessonScreen";

// Future forms (B1-B2), aula 6 (Future time clauses): when, as soon as, until + presente.
// Set 10 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Depois de when, as soon as, until, before, after, if falando do futuro, use o presente: I'll call you when I arrive (não *will arrive*).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll call you when I ",
          after: ".",
          options: ["arrive", "will arrive", "arrived"],
          correctAnswer: "arrive",
          hint: HINT,
          explanation: "Isso aí! Depois de when → presente: arrive.",
          correction: "Quase! Depois de when → presente: **arrive**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We'll wait here until the rain ",
          after: ".",
          options: ["will stop", "stopped", "stops"],
          correctAnswer: "stops",
          hint: HINT,
          explanation: "Isso aí! until + presente: stops.",
          correction: "Quase! until + presente: **stops**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "As soon as she ",
          after: " (get) home, she'll text you.",
          answer: "gets",
          hint: HINT,
          explanation: "Isso! as soon as + presente: gets.",
          correction: "A resposta é **gets**. as soon as + presente: gets.",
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
            ["when", "quando"],
            ["as soon as", "assim que"],
            ["until", "até que"],
            ["before", "antes de"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Conectores de tempo.",
          correction: "Esse par não combina. when = quando · as soon as = assim que · until = até que · before = antes de.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'll tell him as soon as I see him.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm184S5.mp3"),
          options: [
            "I'll tell her as soon as I see her.",
            "I'll tell him as soon as I see him.",
            "I told him as soon as I saw him.",
          ],
          correctAnswer: "I'll tell him as soon as I see him.",
          hint: "Escute him / her e I'll tell / I told.",
          explanation: "Ótimo ouvido! “I'll tell him as soon as I see him.”",
          correction: "A frase é **I'll tell him as soon as I see him.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu vou te ligar quando eu chegar.",
          answer: ["I'll", "call", "you", "when", "I", "arrive"],
          bank: ["I'll", "call", "you", "when", "I", "arrive", "will", "arrived"],
          hint: HINT,
          explanation: "Perfeito! “I'll call you when I arrive.” when + presente.",
          correction: "O certo é **I'll call you when I arrive.** when + presente.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't leave before I ",
          after: " back.",
          options: ["come", "will come", "came"],
          correctAnswer: "come",
          hint: HINT,
          explanation: "Isso aí! before + presente: come.",
          correction: "Quase! before + presente: **come**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "After we ",
          after: " (finish) dinner, we'll go out.",
          answer: "finish",
          hint: HINT,
          explanation: "Isso! after + presente: finish.",
          correction: "A resposta é **finish**. after + presente: finish.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Wait until I get there.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm184S9.mp3"),
          options: [
            "Wait until I get home.",
            "Wait until you get there.",
            "Wait until I get there.",
          ],
          correctAnswer: "Wait until I get there.",
          hint: "Escute I / you e there / home.",
          explanation: "Ótimo ouvido! “Wait until I get there.”",
          correction: "A frase é **Wait until I get there.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When you ",
          after: " to London, visit the British Museum.",
          options: ["will go", "go", "went"],
          correctAnswer: "go",
          hint: HINT,
          explanation: "Isso aí! when + presente: go. Lição completa! 🎉",
          correction: "Quase! when + presente: **go**.",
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

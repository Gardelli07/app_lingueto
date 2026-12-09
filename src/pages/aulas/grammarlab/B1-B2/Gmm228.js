import createLessonScreen from "../../LessonScreen";

// SET 17 (B1-B2), aula 3 (If I were you): dar conselho.
// Set 17 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "If I were you, I'd… = conselho (Se eu fosse você…). Com I / he / she use were: If I were you…";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " you, I'd apologize.",
          options: ["were", "was", "am"],
          correctAnswer: "were",
          hint: HINT,
          explanation: "Isso aí! Conselho → If I were you.",
          correction: "Quase! Conselho → If I **were** you.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I were you, I ",
          after: " that jacket. It's perfect!",
          options: ["'ll buy", "'d buy", "buy"],
          correctAnswer: "'d buy",
          hint: HINT,
          explanation: "Isso aí! Conselho → 'd buy.",
          correction: "Quase! Conselho → **'d buy**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I were you, I ",
          after: " (see) a doctor.",
          answer: "would see",
          instruction: "Type the missing word. Use would.",
          hint: HINT,
          explanation: "Isso! would see.",
          correction: "A resposta é **would see**. would see.",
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
            ["If I were you,", "I'd talk to her."],
            ["If I were him,", "I'd take the job."],
            ["If I were your mum,", "I wouldn't worry."],
            ["If I were her,", "I'd say no."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Conselhos.",
          correction: "Esse par não combina. If I were you, = I'd talk to her. · If I were him, = I'd take the job. · If I were your mum, = I wouldn't worry. · If I were her, = I'd say no..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I were you, I wouldn't say anything.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm228S5.mp3"),
          options: [
            "If I were you, I would say something.",
            "If I were you, I wouldn't do anything.",
            "If I were you, I wouldn't say anything.",
          ],
          correctAnswer: "If I were you, I wouldn't say anything.",
          hint: "Escute wouldn't / would e say / do.",
          explanation: "Ótimo ouvido! “If I were you, I wouldn't say anything.”",
          correction: "A frase é **If I were you, I wouldn't say anything.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu fosse você, eu não iria.",
          answer: ["If", "I", "were", "you,", "I", "wouldn't", "go"],
          bank: ["If", "I", "were", "you,", "I", "wouldn't", "go", "was", "won't"],
          hint: HINT,
          explanation: "Perfeito! “If I were you, I wouldn't go.” If I were you, I wouldn't…",
          correction: "O certo é **If I were you, I wouldn't go.** If I were you, I wouldn't…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I were you, I ",
          after: " drive. Take a taxi.",
          options: ["wouldn't", "won't", "don't"],
          correctAnswer: "wouldn't",
          hint: HINT,
          explanation: "Isso aí! Conselho negativo → wouldn't.",
          correction: "Quase! Conselho negativo → **wouldn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " (be) you, I'd save some money.",
          answer: "were",
          hint: HINT,
          explanation: "Isso! If I were you.",
          correction: "A resposta é **were**. If I were you.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I were you, I'd call him right now.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm228S9.mp3"),
          options: [
            "If I were you, I'd call her right now.",
            "If I were you, I'd call him right now.",
            "If I were you, I'd call him tomorrow.",
          ],
          correctAnswer: "If I were you, I'd call him right now.",
          hint: "Escute him / her e right now / tomorrow.",
          explanation: "Ótimo ouvido! “If I were you, I'd call him right now.”",
          correction: "A frase é **If I were you, I'd call him right now.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I were you, I'd ",
          after: " for that job.",
          options: ["applied", "applying", "apply"],
          correctAnswer: "apply",
          hint: HINT,
          explanation: "Isso aí! would + verbo → apply. Lição completa! 🎉",
          correction: "Quase! would + verbo → **apply**.",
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

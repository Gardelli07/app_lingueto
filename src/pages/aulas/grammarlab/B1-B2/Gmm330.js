import createLessonScreen from "../../LessonScreen";

// Linking words & connectors (B1-B2), aula 4 (Reason & result): because, because of, so, therefore.
// Set 32 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Motivo**: because + frase · because of + substantivo. Resultado: so (…, so…) · therefore (mais formal, = portanto).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It was late, ",
          after: " we took a taxi.",
          options: ["because", "although", "so"],
          correctAnswer: "so",
          hint: HINT,
          explanation: "Isso aí! Resultado → so.",
          correction: "Quase! Resultado → **so**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The flight was cancelled ",
          after: " the storm.",
          options: ["because", "so", "because of"],
          correctAnswer: "because of",
          hint: HINT,
          explanation: "Isso aí! + substantivo → because of.",
          correction: "Quase! + substantivo → **because of**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I stayed home ",
          after: " I was sick. (porque)",
          answer: "because",
          hint: HINT,
          explanation: "Isso! + frase → because.",
          correction: "A resposta é **because**. + frase → because.",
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
            ["because", "porque (+ frase)"],
            ["because of", "por causa de (+ substantivo)"],
            ["so", "então"],
            ["therefore", "portanto"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its meaning.",
          hint: HINT,
          explanation: "Mandou bem! Motivo e resultado.",
          correction: "Esse par não combina. because = porque (+ frase) · because of = por causa de (+ substantivo) · so = então · therefore = portanto.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The roads were closed because of the hurricane.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm330S5.mp3"),
          options: [
            "The roads were closed because of the flood.",
            "The roads were closed because of the hurricane.",
            "The roads were closed, so the hurricane came.",
          ],
          correctAnswer: "The roads were closed because of the hurricane.",
          hint: "Escute hurricane / flood e a estrutura.",
          explanation: "Ótimo ouvido! “The roads were closed because of the hurricane.”",
          correction: "A frase é **The roads were closed because of the hurricane.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Estava calor, então fomos para a praia.",
          answer: ["It", "was", "hot,", "so", "we", "went", "to", "the", "beach"],
          bank: [
            "It",
            "was",
            "hot,",
            "so",
            "we",
            "went",
            "to",
            "the",
            "beach",
            "because",
            "of",
          ],
          hint: HINT,
          explanation: "Perfeito! “It was hot, so we went to the beach.” Resultado → so.",
          correction: "O certo é **It was hot, so we went to the beach.** Resultado → so.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Sales increased. ",
          after: ", the company hired more staff.",
          options: ["Therefore", "Because", "Although"],
          correctAnswer: "Therefore",
          hint: HINT,
          explanation: "Isso aí! Formal → Therefore.",
          correction: "Quase! Formal → **Therefore**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We couldn't swim because ",
          after: " the sharks.",
          answer: "of",
          hint: HINT,
          explanation: "Isso! because of.",
          correction: "A resposta é **of**. because of.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I was tired, so I went to bed early.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm330S9.mp3"),
          options: [
            "I was tired, so I went to bed early.",
            "I was tired because I went to bed early.",
            "I was tired, so I went to bed late.",
          ],
          correctAnswer: "I was tired, so I went to bed early.",
          hint: "Escute so / because e early / late.",
          explanation: "Ótimo ouvido! “I was tired, so I went to bed early.”",
          correction: "A frase é **I was tired, so I went to bed early.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She got the job ",
          after: " she speaks three languages.",
          options: ["because of", "because", "so"],
          correctAnswer: "because",
          hint: HINT,
          explanation: "Isso aí! + frase → because. Lição completa! 🎉",
          correction: "Quase! + frase → **because**.",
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

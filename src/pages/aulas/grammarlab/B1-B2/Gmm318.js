import createLessonScreen from "../../LessonScreen";

// Articles: advanced uses (B1-B2), aula 6 (Fixed expressions): by car, at night, in the morning, on TV.
// Set 30 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Expressões fixas**: by car / bus / plane (sem the) · at night · in the morning / afternoon / evening · on TV · at home · on foot · the radio · the cinema.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I usually go to work by ",
          after: " bus.",
          options: ["the", "a", "(sem artigo)"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! by + transporte → by bus.",
          correction: "Quase! by + transporte → by bus.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I can't sleep at ",
          after: " night.",
          options: ["(sem artigo)", "the", "a"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! → at night.",
          correction: "Quase! → at night.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I always run in ",
          after: " morning. (artigo)",
          answer: "the",
          hint: HINT,
          explanation: "Isso! in the morning.",
          correction: "A resposta é **the**. in the morning.",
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
            ["by car", "de carro"],
            ["at night", "à noite"],
            ["in the morning", "de manhã"],
            ["on foot", "a pé"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Expressões fixas.",
          correction: "Esse par não combina. by car = de carro · at night = à noite · in the morning = de manhã · on foot = a pé.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "What's on TV tonight?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm318S5.mp3"),
          options: [
            "What's on the TV tonight?",
            "What's on TV tonight?",
            "What's on TV tomorrow?",
          ],
          correctAnswer: "What's on TV tonight?",
          hint: "Escute on TV / on the TV e tonight / tomorrow.",
          explanation: "Ótimo ouvido! “What's on TV tonight?”",
          correction: "A frase é **What's on TV tonight?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós fomos para Orlando de carro.",
          answer: ["We", "went", "to", "Orlando", "by", "car"],
          bank: ["We", "went", "to", "Orlando", "by", "car", "the", "a"],
          hint: HINT,
          explanation: "Perfeito! “We went to Orlando by car.” by car.",
          correction: "O certo é **We went to Orlando by car.** by car.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll be at ",
          after: " home all day.",
          options: ["the", "a", "(sem artigo)"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! → at home.",
          correction: "Quase! → at home.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Let's go to ",
          after: " cinema tonight. (artigo)",
          answer: "the",
          hint: HINT,
          explanation: "Isso! go to the cinema.",
          correction: "A resposta é **the**. go to the cinema.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I heard the news on the radio.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm318S9.mp3"),
          options: [
            "I heard the news on radio.",
            "I heard the news on the radio.",
            "I heard the news on TV.",
          ],
          correctAnswer: "I heard the news on the radio.",
          hint: "Escute the radio / radio / TV.",
          explanation: "Ótimo ouvido! “I heard the news on the radio.”",
          correction: "A frase é **I heard the news on the radio.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She goes to school on ",
          after: " foot.",
          options: ["(sem artigo)", "the", "a"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! → on foot. Lição completa! 🎉",
          correction: "Quase! → on foot.",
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

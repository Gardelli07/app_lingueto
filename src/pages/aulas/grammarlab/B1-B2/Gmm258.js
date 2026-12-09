import createLessonScreen from "../../LessonScreen";

// Passive in other tenses & have something done (B1-B2), aula 6 (It is said that…): passiva com verbos de opinião.
// Set 21 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "It is said / believed / thought / reported that… = dizem / acredita-se que…: It is said that the house is haunted.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It ",
          after: " said that the house is haunted.",
          options: ["has", "does", "is"],
          correctAnswer: "is",
          hint: HINT,
          explanation: "Isso aí! → It is said that…",
          correction: "Quase! → It **is** said that…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It is ",
          after: " that the economy will grow.",
          options: ["believe", "believed", "believing"],
          correctAnswer: "believed",
          hint: HINT,
          explanation: "Isso aí! → It is believed that…",
          correction: "Quase! → It is **believed** that…",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "It is ",
          after: " (think) that the painting is worth millions.",
          answer: "thought",
          hint: HINT,
          explanation: "Isso! is + thought.",
          correction: "A resposta é **thought**. is + thought.",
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
            ["It is said that…", "Dizem que…"],
            ["It is believed that…", "Acredita-se que…"],
            ["It is thought that…", "Pensa-se que…"],
            ["It was reported that…", "Foi noticiado que…"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Passiva de opinião.",
          correction: "Esse par não combina. It is said that… = Dizem que… · It is believed that… = Acredita-se que… · It is thought that… = Pensa-se que… · It was reported that… = Foi noticiado que….",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It is said that alligators live in every lake in Florida.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm258S5.mp3"),
          options: [
            "It is said that alligators live in every river in Florida.",
            "It is said that alligators live in every lake in Florida.",
            "It was said that alligators lived in every lake in Florida.",
          ],
          correctAnswer: "It is said that alligators live in every lake in Florida.",
          hint: "Escute lake / river e o tempo.",
          explanation: "Ótimo ouvido! “It is said that alligators live in every lake in Florida.”",
          correction: "A frase é **It is said that alligators live in every lake in Florida.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Acredita-se que ele está no Brasil.",
          answer: ["It", "is", "believed", "that", "he", "is", "in", "Brazil"],
          bank: [
            "It",
            "is",
            "believed",
            "that",
            "he",
            "is",
            "in",
            "Brazil",
            "believe",
            "says",
          ],
          hint: HINT,
          explanation: "Perfeito! “It is believed that he is in Brazil.” It is believed that…",
          correction: "O certo é **It is believed that he is in Brazil.** It is believed that…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It ",
          after: " reported that two people were injured.",
          options: ["was", "were", "did"],
          correctAnswer: "was",
          hint: HINT,
          explanation: "Isso aí! Passado → It was reported.",
          correction: "Quase! Passado → It **was** reported.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "It is ",
          after: " (know) that smoking is bad for you.",
          answer: "known",
          hint: HINT,
          explanation: "Isso! is + known.",
          correction: "A resposta é **known**. is + known.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It is thought that the fire started in the kitchen.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm258S9.mp3"),
          options: [
            "It is thought that the fire started in the garage.",
            "It is known that the fire started in the kitchen.",
            "It is thought that the fire started in the kitchen.",
          ],
          correctAnswer: "It is thought that the fire started in the kitchen.",
          hint: "Escute kitchen / garage e thought / known.",
          explanation: "Ótimo ouvido! “It is thought that the fire started in the kitchen.”",
          correction: "A frase é **It is thought that the fire started in the kitchen.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It is ",
          after: " that the new stadium will open next year.",
          options: ["expect", "expecting", "expected"],
          correctAnswer: "expected",
          hint: HINT,
          explanation: "Isso aí! → It is expected. Lição completa! 🎉",
          correction: "Quase! → It is **expected**.",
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

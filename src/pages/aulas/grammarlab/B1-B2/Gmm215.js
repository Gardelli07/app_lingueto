import createLessonScreen from "../../LessonScreen";

// SET 15 (B1-B2), aula 4 (Can't have / couldn't have): dedução negativa sobre o passado.
// Set 15 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "can't have / couldn't have + particípio = com certeza não aconteceu: He can't have seen us. We were hiding.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " seen us. We were hiding.",
          options: ["mustn't have", "can't have", "can't"],
          correctAnswer: "can't have",
          hint: HINT,
          explanation: "Isso aí! Certeza que não → can't have seen.",
          correction: "Quase! Certeza que não → **can't have** seen.",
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
          after: " finished already! She started five minutes ago.",
          options: ["couldn't have", "must have", "shouldn't have"],
          correctAnswer: "couldn't have",
          hint: HINT,
          explanation: "Isso aí! Impossível → couldn't have finished.",
          correction: "Quase! Impossível → **couldn't have** finished.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You can't have ",
          after: " (read) the whole book in one hour!",
          answer: "read",
          hint: HINT,
          explanation: "Isso! can't have + read (particípio igual).",
          correction: "A resposta é **read**. can't have + read (particípio igual).",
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
            ["He can't have seen us.", "Ele não pode ter nos visto."],
            ["She couldn't have known.", "Ela não tinha como saber."],
            ["It can't have been easy.", "Não deve ter sido fácil."],
            ["They can't have left.", "Eles não podem ter ido embora."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Can't have.",
          correction: "Esse par não combina. He can't have seen us. = Ele não pode ter nos visto. · She couldn't have known. = Ela não tinha como saber. · It can't have been easy. = Não deve ter sido fácil. · They can't have left. = Eles não podem ter ido embora..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It can't have been easy for you.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm215S5.mp3"),
          options: [
            "It must have been easy for you.",
            "It can't have been easy for you.",
            "It can't have been easy for them.",
          ],
          correctAnswer: "It can't have been easy for you.",
          hint: "Escute can't / must e you / them.",
          explanation: "Ótimo ouvido! “It can't have been easy for you.”",
          correction: "A frase é **It can't have been easy for you.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele não pode ter dito isso.",
          answer: ["He", "can't", "have", "said", "that"],
          bank: ["He", "can't", "have", "said", "that", "mustn't", "say"],
          hint: HINT,
          explanation: "Perfeito! “He can't have said that.” can't have + particípio.",
          correction: "O certo é **He can't have said that.** can't have + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "They ",
          after: " gone out. The car is still here.",
          options: ["can't have", "must have", "might"],
          correctAnswer: "can't have",
          hint: HINT,
          explanation: "Isso aí! Carro está aqui → can't have gone out.",
          correction: "Quase! Carro está aqui → **can't have** gone out.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She couldn't have ",
          after: " (steal) the money. She was with me all day.",
          answer: "stolen",
          hint: HINT,
          explanation: "Isso! couldn't have + stolen.",
          correction: "A resposta é **stolen**. couldn't have + stolen.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You couldn't have known about it.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm215S9.mp3"),
          options: [
            "You could have known about it.",
            "You shouldn't have known about it.",
            "You couldn't have known about it.",
          ],
          correctAnswer: "You couldn't have known about it.",
          hint: "Escute couldn't / could / shouldn't.",
          explanation: "Ótimo ouvido! “You couldn't have known about it.”",
          correction: "A frase é **You couldn't have known about it.** Use o botão 0.5× para ouvir de novo.",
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
          after: " left my phone at home. I used it on the bus.",
          options: ["must have", "should have", "can't have"],
          correctAnswer: "can't have",
          hint: HINT,
          explanation: "Isso aí! Usou no ônibus → can't have left it. Lição completa! 🎉",
          correction: "Quase! Usou no ônibus → **can't have** left it.",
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

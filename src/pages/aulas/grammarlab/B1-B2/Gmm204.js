import createLessonScreen from "../../LessonScreen";

// Obligation & advice (B1-B2), aula 6 (Need to / needn't): necessidade.
// Set 13 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "need to + verbo = é necessário. don't need to / needn't + verbo = não é necessário.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " to buy some milk.",
          options: ["needn't", "need", "must to"],
          correctAnswer: "need",
          hint: HINT,
          explanation: "Isso aí! Necessidade → need to.",
          correction: "Quase! Necessidade → **need** to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " bring anything. We have everything.",
          options: ["needn't", "need", "mustn't"],
          correctAnswer: "needn't",
          hint: HINT,
          explanation: "Isso aí! Não é necessário → needn't.",
          correction: "Quase! Não é necessário → **needn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Do we need ",
          after: " (to) book in advance?",
          answer: "to",
          hint: HINT,
          explanation: "Isso! need to + verbo.",
          correction: "A resposta é **to**. need to + verbo.",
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
            ["I need to rest.", "Preciso descansar."],
            ["You needn't worry.", "Você não precisa se preocupar."],
            ["She doesn't need to come.", "Ela não precisa vir."],
            ["Do I need to pay?", "Preciso pagar?"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Need.",
          correction: "Esse par não combina. I need to rest. = Preciso descansar. · You needn't worry. = Você não precisa se preocupar. · She doesn't need to come. = Ela não precisa vir. · Do I need to pay? = Preciso pagar?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You don't need to print the ticket.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm204S5.mp3"),
          options: [
            "You need to print the ticket.",
            "You don't need to bring the ticket.",
            "You don't need to print the ticket.",
          ],
          correctAnswer: "You don't need to print the ticket.",
          hint: "Escute don't need / need e print / bring.",
          explanation: "Ótimo ouvido! “You don't need to print the ticket.”",
          correction: "A frase é **You don't need to print the ticket.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu preciso falar com você.",
          answer: ["I", "need", "to", "talk", "to", "you"],
          bank: ["I", "need", "to", "talk", "to", "you", "needs", "talking"],
          hint: HINT,
          explanation: "Perfeito! “I need to talk to you.” need to + verbo.",
          correction: "O certo é **I need to talk to you.** need to + verbo.",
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
          after: " to see a doctor. She's very sick.",
          options: ["needn't", "need", "needs"],
          correctAnswer: "needs",
          hint: HINT,
          explanation: "Isso aí! She → needs to.",
          correction: "Quase! She → **needs** to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You don't ",
          after: " to hurry. We have plenty of time.",
          answer: "need",
          hint: HINT,
          explanation: "Isso! Não é necessário → don't need to.",
          correction: "A resposta é **need**. Não é necessário → don't need to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Do I need a visa for Canada?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm204S9.mp3"),
          options: [
            "Do I need a visa for Cuba?",
            "Do I need a visa for Canada?",
            "Did I need a visa for Canada?",
          ],
          correctAnswer: "Do I need a visa for Canada?",
          hint: "Escute Do / Did e Canada / Cuba.",
          explanation: "Ótimo ouvido! “Do I need a visa for Canada?”",
          correction: "A frase é **Do I need a visa for Canada?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We ",
          after: " to leave now. The train is at 8.",
          options: ["need", "needn't", "needs"],
          correctAnswer: "need",
          hint: HINT,
          explanation: "Isso aí! Necessidade → need to. Lição completa! 🎉",
          correction: "Quase! Necessidade → **need** to.",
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

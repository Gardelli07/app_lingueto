import createLessonScreen from "../../LessonScreen";

// SET 15 (B1-B2), aula 5 (Might have / may have): possibilidade sobre o passado.
// Set 15 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**might have / may have + particípio = talvez tenha acontecido**: They might have missed the bus.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "They're late. They ",
          after: " missed the bus.",
          options: ["might", "might have", "must"],
          correctAnswer: "might have",
          hint: HINT,
          explanation: "Isso aí! Talvez no passado → might have missed.",
          correction: "Quase! Talvez no passado → **might have** missed.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm not sure. She ",
          after: " gone to the bank.",
          options: ["may have", "can't have", "may"],
          correctAnswer: "may have",
          hint: HINT,
          explanation: "Isso aí! Talvez → may have gone.",
          correction: "Quase! Talvez → **may have** gone.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I can't find my wallet. I might have ",
          after: " (drop) it in the taxi.",
          answer: "dropped",
          hint: HINT,
          explanation: "Isso! might have + dropped.",
          correction: "A resposta é **dropped**. might have + dropped.",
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
            ["He might have forgotten.", "Talvez ele tenha esquecido."],
            ["She may have left.", "Talvez ela tenha ido embora."],
            ["They might not have heard.", "Talvez eles não tenham ouvido."],
            ["It may have been Tom.", "Pode ter sido o Tom."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Might / may have.",
          correction: "Esse par não combina. He might have forgotten. = Talvez ele tenha esquecido. · She may have left. = Talvez ela tenha ido embora. · They might not have heard. = Talvez eles não tenham ouvido. · It may have been Tom. = Pode ter sido o Tom..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He might not have heard the phone.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm216S5.mp3"),
          options: [
            "He must not have heard the phone.",
            "He might not have heard the door.",
            "He might not have heard the phone.",
          ],
          correctAnswer: "He might not have heard the phone.",
          hint: "Escute might / must e phone / door.",
          explanation: "Ótimo ouvido! “He might not have heard the phone.”",
          correction: "A frase é **He might not have heard the phone.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Talvez eles tenham se perdido.",
          answer: ["They", "might", "have", "got", "lost"],
          bank: ["They", "might", "have", "got", "lost", "must", "get"],
          hint: HINT,
          explanation: "Perfeito! “They might have got lost.” might have + particípio.",
          correction: "O certo é **They might have got lost.** might have + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She didn't reply. She ",
          after: " seen my message.",
          options: ["may not have", "mustn't have", "may not"],
          correctAnswer: "may not have",
          hint: HINT,
          explanation: "Isso aí! Talvez não → may not have seen.",
          correction: "Quase! Talvez não → **may not have** seen.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Who ate the cake? It may have ",
          after: " (be) the dog!",
          answer: "been",
          hint: HINT,
          explanation: "Isso! may have + been.",
          correction: "A resposta é **been**. may have + been.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The letter may have been lost in the post.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm216S9.mp3"),
          options: [
            "The letter must have been lost in the post.",
            "The letter may have been lost in the post.",
            "The parcel may have been lost in the post.",
          ],
          correctAnswer: "The letter may have been lost in the post.",
          hint: "Escute may / must e letter / parcel.",
          explanation: "Ótimo ouvido! “The letter may have been lost in the post.”",
          correction: "A frase é **The letter may have been lost in the post.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " taken the wrong road. I'm not sure.",
          options: ["must have", "can't have", "might have"],
          correctAnswer: "might have",
          hint: HINT,
          explanation: "Isso aí! Não tenho certeza → might have taken. Lição completa! 🎉",
          correction: "Quase! Não tenho certeza → **might have** taken.",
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

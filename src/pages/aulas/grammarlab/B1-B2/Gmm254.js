import createLessonScreen from "../../LessonScreen";

// Passive in other tenses & have something done (B1-B2), aula 2 (Present perfect passive): has been + particípio.
// Set 21 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Passiva no present perfect**: has / have been + particípio: The meeting has been cancelled. Your order has been shipped.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The meeting ",
          after: " cancelled.",
          options: ["have been", "has being", "has been"],
          correctAnswer: "has been",
          hint: HINT,
          explanation: "Isso aí! Singular → has been.",
          correction: "Quase! Singular → **has been**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Your bags ",
          after: " sent to the wrong airport.",
          options: ["has been", "have been", "have being"],
          correctAnswer: "have been",
          hint: HINT,
          explanation: "Isso aí! Plural → have been.",
          correction: "Quase! Plural → **have been**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Your order has been ",
          after: " (ship).",
          answer: "shipped",
          hint: HINT,
          explanation: "Isso! has been + shipped.",
          correction: "A resposta é **shipped**. has been + shipped.",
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
            ["has been cancelled", "foi cancelado"],
            ["have been sold", "foram vendidos"],
            ["has been found", "foi encontrado"],
            ["have been invited", "foram convidados"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Present perfect passivo.",
          correction: "Esse par não combina. has been cancelled = foi cancelado · have been sold = foram vendidos · has been found = foi encontrado · have been invited = foram convidados.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Your flight has been delayed by two hours.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm254S5.mp3"),
          options: [
            "Your flight has been cancelled.",
            "Your flight has been delayed by two hours.",
            "Your flight has been delayed by three hours.",
          ],
          correctAnswer: "Your flight has been delayed by two hours.",
          hint: "Escute delayed / cancelled e two / three.",
          explanation: "Ótimo ouvido! “Your flight has been delayed by two hours.”",
          correction: "A frase é **Your flight has been delayed by two hours.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Todos os ingressos foram vendidos.",
          answer: ["All", "the", "tickets", "have", "been", "sold"],
          bank: ["All", "the", "tickets", "have", "been", "sold", "has", "being"],
          hint: HINT,
          explanation: "Perfeito! “All the tickets have been sold.” have been + particípio.",
          correction: "O certo é **All the tickets have been sold.** have been + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " the email been sent yet?",
          options: ["Has", "Have", "Is"],
          correctAnswer: "Has",
          hint: HINT,
          explanation: "Isso aí! Pergunta singular → Has.",
          correction: "Quase! Pergunta singular → **Has**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The documents have ",
          after: " (not / be) signed yet.",
          answer: "not been",
          instruction: "Type 2 words (negative).",
          hint: HINT,
          explanation: "Isso! have not been.",
          correction: "A resposta é **not been**. have not been.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "A wallet has been found in room twelve.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm254S9.mp3"),
          options: [
            "A wallet has been lost in room twelve.",
            "A wallet has been found in room twenty.",
            "A wallet has been found in room twelve.",
          ],
          correctAnswer: "A wallet has been found in room twelve.",
          hint: "Escute found / lost e twelve / twenty.",
          explanation: "Ótimo ouvido! “A wallet has been found in room twelve.”",
          correction: "A frase é **A wallet has been found in room twelve.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Three new stores ",
          after: " opened this year.",
          options: ["have been", "has been", "were be"],
          correctAnswer: "have been",
          hint: HINT,
          explanation: "Isso aí! Plural → have been. Lição completa! 🎉",
          correction: "Quase! Plural → **have been**.",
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

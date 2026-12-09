import createLessonScreen from "../../LessonScreen";

// Defining relative clauses (B1-B2), aula 3 (Where & when): lugares e momentos.
// Set 24 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**where = onde (lugares)**: the café where we met. when = em que (momentos): the day when I arrived.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This is the café ",
          after: " we met.",
          options: ["where", "when", "which"],
          correctAnswer: "where",
          hint: HINT,
          explanation: "Isso aí! Lugar → where.",
          correction: "Quase! Lugar → **where**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I remember the day ",
          after: " I arrived in Florida.",
          options: ["where", "when", "who"],
          correctAnswer: "when",
          hint: HINT,
          explanation: "Isso aí! Momento → when.",
          correction: "Quase! Momento → **when**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "That's the hospital ",
          after: " I was born.",
          answer: "where",
          hint: HINT,
          explanation: "Isso! Lugar → where.",
          correction: "A resposta é **where**. Lugar → where.",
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
            ["the beach where", "we swam"],
            ["the year when", "I graduated"],
            ["the hotel where", "we stayed"],
            ["the moment when", "I saw her"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Where e when.",
          correction: "Esse par não combina. the beach where = we swam · the year when = I graduated · the hotel where = we stayed · the moment when = I saw her.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Key West is the place where I want to retire.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm274S5.mp3"),
          options: [
            "Key West is the place where I want to live.",
            "Key West is the place when I want to retire.",
            "Key West is the place where I want to retire.",
          ],
          correctAnswer: "Key West is the place where I want to retire.",
          hint: "Escute retire / live e where / when.",
          explanation: "Ótimo ouvido! “Key West is the place where I want to retire.”",
          correction: "A frase é **Key West is the place where I want to retire.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Esse é o restaurante onde nós jantamos.",
          answer: ["This", "is", "the", "restaurant", "where", "we", "had", "dinner"],
          bank: [
            "This",
            "is",
            "the",
            "restaurant",
            "where",
            "we",
            "had",
            "dinner",
            "when",
            "which",
          ],
          hint: HINT,
          explanation: "Perfeito! “This is the restaurant where we had dinner.” Lugar → where.",
          correction: "O certo é **This is the restaurant where we had dinner.** Lugar → where.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Summer is the season ",
          after: " the parks are busiest.",
          options: ["where", "when", "who"],
          correctAnswer: "when",
          hint: HINT,
          explanation: "Isso aí! Tempo → when.",
          correction: "Quase! Tempo → **when**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'll never forget the night ",
          after: " we got engaged.",
          answer: "when",
          hint: HINT,
          explanation: "Isso! Momento → when.",
          correction: "A resposta é **when**. Momento → when.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Do you know a store where I can buy sunscreen?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm274S9.mp3"),
          options: [
            "Do you know a store where I can buy sunscreen?",
            "Do you know a store where I can buy sunglasses?",
            "Do you know a store when I can buy sunscreen?",
          ],
          correctAnswer: "Do you know a store where I can buy sunscreen?",
          hint: "Escute sunscreen / sunglasses.",
          explanation: "Ótimo ouvido! “Do you know a store where I can buy sunscreen?”",
          correction: "A frase é **Do you know a store where I can buy sunscreen?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That's the town ",
          after: " my parents grew up.",
          options: ["where", "which", "when"],
          correctAnswer: "where",
          hint: HINT,
          explanation: "Isso aí! Lugar → where. Lição completa! 🎉",
          correction: "Quase! Lugar → **where**.",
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

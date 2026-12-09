import createLessonScreen from "../../LessonScreen";

// Defining relative clauses (B1-B2), aula 2 (Which & that): coisas.
// Set 24 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**which ou that = que, para coisas e animais**: The phone that I bought is great. The bus which goes to the beach…";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The phone ",
          after: " I bought is great.",
          options: ["who", "where", "that"],
          correctAnswer: "that",
          hint: HINT,
          explanation: "Isso aí! Coisa → that.",
          correction: "Quase! Coisa → **that**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This is the bus ",
          after: " goes to the beach.",
          options: ["who", "which", "whose"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! Coisa → which.",
          correction: "Quase! Coisa → **which**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I lost the ring ",
          after: " my grandmother gave me.",
          answer: "that",
          instruction: "A thing. Start with th.",
          hint: HINT,
          explanation: "Isso! Coisa → that.",
          correction: "A resposta é **that**. Coisa → that.",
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
            ["a fridge", "is a machine that keeps food cold."],
            ["a key", "is a thing which opens a door."],
            ["a map", "is a paper that shows places."],
            ["an umbrella", "is a thing which protects you from rain."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its definition.",
          hint: HINT,
          explanation: "Mandou bem! Definições com which/that.",
          correction: "Esse par não combina. a fridge = is a machine that keeps food cold. · a key = is a thing which opens a door. · a map = is a paper that shows places. · an umbrella = is a thing which protects you from rain..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The hotel that we booked has a great pool.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm273S5.mp3"),
          options: [
            "The hotel that we booked has a great view.",
            "The hotel who we booked has a great pool.",
            "The hotel that we booked has a great pool.",
          ],
          correctAnswer: "The hotel that we booked has a great pool.",
          hint: "Escute pool / view e that / who.",
          explanation: "Ótimo ouvido! “The hotel that we booked has a great pool.”",
          correction: "A frase é **The hotel that we booked has a great pool.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O carro que eu aluguei é vermelho.",
          answer: ["The", "car", "that", "I", "rented", "is", "red"],
          bank: ["The", "car", "that", "I", "rented", "is", "red", "who", "rent"],
          hint: HINT,
          explanation: "Perfeito! “The car that I rented is red.” Coisa → that.",
          correction: "O certo é **The car that I rented is red.** Coisa → that.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Where are the shoes ",
          after: " were on the floor?",
          options: ["who", "that", "where"],
          correctAnswer: "that",
          hint: HINT,
          explanation: "Isso aí! Coisas → that.",
          correction: "Quase! Coisas → **that**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Is this the train ",
          after: " goes to Miami?",
          answer: "which",
          instruction: "A thing. Start with wh.",
          hint: HINT,
          explanation: "Isso! Coisa → which.",
          correction: "A resposta é **which**. Coisa → which.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I love the dress which you're wearing.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm273S9.mp3"),
          options: [
            "I love the dress which you're wearing.",
            "I love the dress which you were wearing.",
            "I love the shoes which you're wearing.",
          ],
          correctAnswer: "I love the dress which you're wearing.",
          hint: "Escute you're / you were e dress / shoes.",
          explanation: "Ótimo ouvido! “I love the dress which you're wearing.”",
          correction: "A frase é **I love the dress which you're wearing.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The film ",
          after: " we watched last night was boring.",
          options: ["who", "when", "which"],
          correctAnswer: "which",
          hint: HINT,
          explanation: "Isso aí! Coisa → which. Lição completa! 🎉",
          correction: "Quase! Coisa → **which**.",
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

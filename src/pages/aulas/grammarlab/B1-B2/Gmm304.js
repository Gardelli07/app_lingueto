import createLessonScreen from "../../LessonScreen";

// Comparatives & superlatives (advanced) (B1-B2), aula 6 (Superlative + present perfect): the best… I've ever….
// Set 28 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "the + superlativo + I've ever + particípio = o mais… que eu já…: It's the most beautiful place I've ever seen.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's the most beautiful place I've ever ",
          after: ".",
          options: ["saw", "seen", "see"],
          correctAnswer: "seen",
          hint: HINT,
          explanation: "Isso aí! I've ever + seen.",
          correction: "Quase! I've ever + **seen**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That was ",
          after: " meal I've ever had.",
          options: ["the best", "better", "best"],
          correctAnswer: "the best",
          hint: HINT,
          explanation: "Isso aí! → the best.",
          correction: "Quase! → **the best**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He's the funniest person I have ever ",
          after: " (meet).",
          answer: "met",
          hint: HINT,
          explanation: "Isso! ever + met.",
          correction: "A resposta é **met**. ever + met.",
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
            ["the best film", "I've ever seen"],
            ["the worst food", "I've ever eaten"],
            ["the nicest people", "I've ever met"],
            ["the longest flight", "I've ever taken"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Superlativo + ever.",
          correction: "Esse par não combina. the best film = I've ever seen · the worst food = I've ever eaten · the nicest people = I've ever met · the longest flight = I've ever taken.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "This is the craziest thing I've ever done.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm304S5.mp3"),
          options: [
            "This is the craziest thing I've ever done.",
            "This is the craziest thing I've ever heard.",
            "This is the craziest thing I did.",
          ],
          correctAnswer: "This is the craziest thing I've ever done.",
          hint: "Escute done / heard e o tempo.",
          explanation: "Ótimo ouvido! “This is the craziest thing I've ever done.”",
          correction: "A frase é **This is the craziest thing I've ever done.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Esse é o melhor livro que eu já li.",
          answer: ["This", "is", "the", "best", "book", "I've", "ever", "read"],
          bank: [
            "This",
            "is",
            "the",
            "best",
            "book",
            "I've",
            "ever",
            "read",
            "better",
            "never",
          ],
          hint: HINT,
          explanation: "Perfeito! “This is the best book I've ever read.” the best… I've ever…",
          correction: "O certo é **This is the best book I've ever read.** the best… I've ever…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Is this the ",
          after: " you've ever been?",
          options: ["far", "farthest", "farther"],
          correctAnswer: "farthest",
          hint: HINT,
          explanation: "Isso aí! → the farthest.",
          correction: "Quase! → the **farthest**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "It was the most expensive hotel we had ever ",
          after: " (stay) in.",
          answer: "stayed",
          hint: HINT,
          explanation: "Isso! ever + stayed.",
          correction: "A resposta é **stayed**. ever + stayed.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "That was the best vacation we've ever had.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm304S9.mp3"),
          options: [
            "That was the worst vacation we've ever had.",
            "That was the best vacation we've ever taken.",
            "That was the best vacation we've ever had.",
          ],
          correctAnswer: "That was the best vacation we've ever had.",
          hint: "Escute best / worst e had / taken.",
          explanation: "Ótimo ouvido! “That was the best vacation we've ever had.”",
          correction: "A frase é **That was the best vacation we've ever had.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Key West has the ",
          after: " sunsets I've ever seen.",
          options: ["most beautiful", "more beautiful", "beautifulest"],
          correctAnswer: "most beautiful",
          hint: HINT,
          explanation: "Isso aí! → most beautiful. Lição completa! 🎉",
          correction: "Quase! → **most beautiful**.",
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

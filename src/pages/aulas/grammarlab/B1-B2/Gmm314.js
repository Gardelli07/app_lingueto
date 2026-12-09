import createLessonScreen from "../../LessonScreen";

// Articles: advanced uses (B1-B2), aula 2 (The: specific & unique): específico e único.
// Set 30 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**the = algo específico (os dois sabem qual) ou único**: The sun. The book on the table. Segunda menção: I saw a dog. The dog was huge.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " sun is very strong in Florida.",
          options: ["A", "The", "(sem artigo)"],
          correctAnswer: "The",
          hint: HINT,
          explanation: "Isso aí! Único → The sun.",
          correction: "Quase! Único → **The** sun.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Can you pass me ",
          after: " salt, please?",
          options: ["a", "(sem artigo)", "the"],
          correctAnswer: "the",
          hint: HINT,
          explanation: "Isso aí! Específico (o da mesa) → the.",
          correction: "Quase! Específico (o da mesa) → **the**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I bought a car and a bike. ",
          after: " car is red. (segunda menção)",
          answer: "The",
          hint: HINT,
          explanation: "Isso! Segunda menção → The.",
          correction: "A resposta é **The**. Segunda menção → The.",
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
            ["the moon", "a lua"],
            ["the book on the table", "o livro na mesa"],
            ["the president", "o presidente"],
            ["the internet", "a internet"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! The.",
          correction: "Esse par não combina. the moon = a lua · the book on the table = o livro na mesa · the president = o presidente · the internet = a internet.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The hotel we stayed at was right on the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm314S5.mp3"),
          options: [
            "A hotel we stayed at was right on the beach.",
            "The hotel we stayed at was right by the beach.",
            "The hotel we stayed at was right on the beach.",
          ],
          correctAnswer: "The hotel we stayed at was right on the beach.",
          hint: "Escute The / A e on / by.",
          explanation: "Ótimo ouvido! “The hotel we stayed at was right on the beach.”",
          correction: "A frase é **The hotel we stayed at was right on the beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O restaurante que você indicou é ótimo.",
          answer: ["The", "restaurant", "you", "recommended", "is", "great"],
          bank: [
            "The",
            "restaurant",
            "you",
            "recommended",
            "is",
            "great",
            "A",
            "an",
          ],
          hint: HINT,
          explanation: "Perfeito! “The restaurant you recommended is great.” Específico → the.",
          correction: "O certo é **The restaurant you recommended is great.** Específico → the.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I met a man and a woman. ",
          after: " woman was from Cuba.",
          options: ["The", "A", "(sem artigo)"],
          correctAnswer: "The",
          hint: HINT,
          explanation: "Isso aí! Segunda menção → The.",
          correction: "Quase! Segunda menção → **The**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Who is ",
          after: " best player on the team? (superlativo)",
          answer: "the",
          hint: HINT,
          explanation: "Isso! Superlativo → the best.",
          correction: "A resposta é **the**. Superlativo → the best.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Turn off the lights when you leave.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm314S9.mp3"),
          options: [
            "Turn off the light when you leave.",
            "Turn off the lights when you leave.",
            "Turn on the lights when you leave.",
          ],
          correctAnswer: "Turn off the lights when you leave.",
          hint: "Escute lights / light e off / on.",
          explanation: "Ótimo ouvido! “Turn off the lights when you leave.”",
          correction: "A frase é **Turn off the lights when you leave.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What's ",
          after: " name of this street?",
          options: ["a", "(sem artigo)", "the"],
          correctAnswer: "the",
          hint: HINT,
          explanation: "Isso aí! Específico → the. Lição completa! 🎉",
          correction: "Quase! Específico → **the**.",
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

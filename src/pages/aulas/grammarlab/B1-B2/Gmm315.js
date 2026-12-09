import createLessonScreen from "../../LessonScreen";

// Articles: advanced uses (B1-B2), aula 3 (No article: general ideas): generalizações.
// Set 30 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Sem artigo para falar em geral (plurais e incontáveis)**: Dogs are loyal. I love music. Coffee is expensive. (Em português usamos 'o/os', em inglês não!)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " dogs are loyal animals.",
          options: ["The", "(sem artigo)", "A"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Geral → sem artigo: Dogs are loyal.",
          correction: "Quase! Geral → sem artigo: Dogs are loyal.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I love ",
          after: " music.",
          options: ["(sem artigo)", "the", "a"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Geral → I love music.",
          correction: "Quase! Geral → I love music.",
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
          after: " coffee is expensive in this café. (este café específico)",
          options: ["(sem artigo)", "A", "The"],
          correctAnswer: "The",
          hint: HINT,
          explanation: "Isso aí! Específico (deste café) → The coffee.",
          correction: "Quase! Específico (deste café) → **The** coffee.",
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
            ["Cats are independent.", "Gatos são independentes."],
            [
              "The cats next door are noisy.",
              "Os gatos do vizinho são barulhentos.",
            ],
            ["I like Italian food.", "Gosto de comida italiana."],
            ["The food here is great.", "A comida daqui é ótima."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Geral × específico.",
          correction: "Esse par não combina. Cats are independent. = Gatos são independentes. · The cats next door are noisy. = Os gatos do vizinho são barulhentos. · I like Italian food. = Gosto de comida italiana. · The food here is great. = A comida daqui é ótima..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Children love the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm315S5.mp3"),
          options: [
            "The children love the beach.",
            "Children love the beach.",
            "Children love the pool.",
          ],
          correctAnswer: "Children love the beach.",
          hint: "Escute Children / The children e beach / pool.",
          explanation: "Ótimo ouvido! “Children love the beach.”",
          correction: "A frase é **Children love the beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "A vida é curta.",
          answer: ["Life", "is", "short"],
          bank: ["Life", "is", "short", "The", "A"],
          hint: HINT,
          explanation: "Perfeito! “Life is short.” Geral → sem artigo.",
          correction: "O certo é **Life is short.** Geral → sem artigo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I think ",
          after: " (cat) are better than dogs. (geral, plural)",
          answer: "cats",
          hint: HINT,
          explanation: "Isso! Geral → cats (sem artigo).",
          correction: "A resposta é **cats**. Geral → cats (sem artigo).",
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
          after: " money doesn't buy happiness.",
          options: ["(sem artigo)", "The", "A"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Geral → Money.",
          correction: "Quase! Geral → Money.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Americans drink a lot of iced tea.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm315S9.mp3"),
          options: [
            "The Americans drink a lot of iced tea.",
            "Americans drink a lot of iced coffee.",
            "Americans drink a lot of iced tea.",
          ],
          correctAnswer: "Americans drink a lot of iced tea.",
          hint: "Escute Americans / The Americans e tea / coffee.",
          explanation: "Ótimo ouvido! “Americans drink a lot of iced tea.”",
          correction: "A frase é **Americans drink a lot of iced tea.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm afraid of ",
          after: " sharks.",
          options: ["the", "(sem artigo)", "a"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Geral → sharks. Lição completa! 🎉",
          correction: "Quase! Geral → sharks.",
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

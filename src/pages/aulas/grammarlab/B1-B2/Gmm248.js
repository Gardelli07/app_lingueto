import createLessonScreen from "../../LessonScreen";

// SET 20 (B1-B2), aula 3 (By + agent): quem fez a ação.
// Set 20 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Para dizer quem fez a ação, use by**: The book was written by J.K. Rowling. Só use by quando a informação é importante.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The book was written ",
          after: " J.K. Rowling.",
          options: ["by", "from", "of"],
          correctAnswer: "by",
          hint: HINT,
          explanation: "Isso aí! Quem fez → by.",
          correction: "Quase! Quem fez → **by**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The Mona Lisa ",
          after: " by Leonardo da Vinci.",
          options: ["painted", "was painted", "is painting"],
          correctAnswer: "was painted",
          hint: HINT,
          explanation: "Isso aí! Passiva → was painted.",
          correction: "Quase! Passiva → **was painted**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The phone was invented ",
          after: " Alexander Graham Bell.",
          answer: "by",
          hint: HINT,
          explanation: "Isso! by.",
          correction: "A resposta é **by**. by.",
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
            ["written by", "escrito por"],
            ["painted by", "pintado por"],
            ["directed by", "dirigido por"],
            ["invented by", "inventado por"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! By + agente.",
          correction: "Esse par não combina. written by = escrito por · painted by = pintado por · directed by = dirigido por · invented by = inventado por.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "This song was written by my brother.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm248S5.mp3"),
          options: [
            "This song was sung by my brother.",
            "This song was written for my brother.",
            "This song was written by my brother.",
          ],
          correctAnswer: "This song was written by my brother.",
          hint: "Escute written / sung e by / for.",
          explanation: "Ótimo ouvido! “This song was written by my brother.”",
          correction: "A frase é **This song was written by my brother.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O bolo foi feito pela minha avó.",
          answer: ["The", "cake", "was", "made", "by", "my", "grandmother"],
          bank: [
            "The",
            "cake",
            "was",
            "made",
            "by",
            "my",
            "grandmother",
            "from",
            "make",
          ],
          hint: HINT,
          explanation: "Perfeito! “The cake was made by my grandmother.” was made by…",
          correction: "O certo é **The cake was made by my grandmother.** was made by…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The window was broken ",
          after: " some kids playing football.",
          options: ["by", "for", "with"],
          correctAnswer: "by",
          hint: HINT,
          explanation: "Isso aí! Quem fez → by.",
          correction: "Quase! Quem fez → **by**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Titanic was ",
          after: " (direct) by James Cameron.",
          answer: "directed",
          hint: HINT,
          explanation: "Isso! was + directed.",
          correction: "A resposta é **directed**. was + directed.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The new hospital was opened by the mayor.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm248S9.mp3"),
          options: [
            "The new hospital was opened by the governor.",
            "The new hospital was opened by the mayor.",
            "The new school was opened by the mayor.",
          ],
          correctAnswer: "The new hospital was opened by the mayor.",
          hint: "Escute mayor / governor e hospital / school.",
          explanation: "Ótimo ouvido! “The new hospital was opened by the mayor.”",
          correction: "A frase é **The new hospital was opened by the mayor.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The pizza ",
          after: " by a delivery driver.",
          options: ["was brought", "brought", "were brought"],
          correctAnswer: "was brought",
          hint: HINT,
          explanation: "Isso aí! Singular → was brought. Lição completa! 🎉",
          correction: "Quase! Singular → **was brought**.",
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

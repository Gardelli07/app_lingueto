import createLessonScreen from "../../LessonScreen";

// Articles: advanced uses (B1-B2), aula 5 (Geography): the USA, the Alps, the Amazon × Brazil, Lake Como.
// Set 30 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**the**: países com States/Kingdom/Republic (the USA, the UK), plurais (the Bahamas), rios, mares, oceanos, cadeias de montanhas (the Amazon, the Atlantic, the Andes). Sem the: maioria dos países, cidades, lagos e montanhas sozinhas (Brazil, Miami, Lake Okeechobee, Mount Everest).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I live in ",
          after: " USA.",
          options: ["the", "(sem artigo)", "a"],
          correctAnswer: "the",
          hint: HINT,
          explanation: "Isso aí! United States → the USA.",
          correction: "Quase! United States → **the** USA.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm from ",
          after: " Brazil.",
          options: ["the", "a", "(sem artigo)"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Maioria dos países → Brazil.",
          correction: "Quase! Maioria dos países → Brazil.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We swam in ",
          after: " Atlantic Ocean. (artigo)",
          answer: "the",
          hint: HINT,
          explanation: "Isso! Oceanos → the.",
          correction: "A resposta é **the**. Oceanos → the.",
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
            ["the USA", "com the (States)"],
            ["Brazil", "sem artigo (país)"],
            ["the Amazon", "com the (rio)"],
            ["Lake Okeechobee", "sem artigo (lago)"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a place, then its rule.",
          hint: HINT,
          explanation: "Mandou bem! Geografia.",
          correction: "Esse par não combina. the USA = com the (States) · Brazil = sem artigo (país) · the Amazon = com the (rio) · Lake Okeechobee = sem artigo (lago).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We flew over the Andes.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm317S5.mp3"),
          options: [
            "We flew over the Alps.",
            "We flew over the Andes.",
            "We flew over Andes.",
          ],
          correctAnswer: "We flew over the Andes.",
          hint: "Escute Andes / Alps e o artigo.",
          explanation: "Ótimo ouvido! “We flew over the Andes.”",
          correction: "A frase é **We flew over the Andes.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós visitamos as Bahamas.",
          answer: ["We", "visited", "the", "Bahamas"],
          bank: ["We", "visited", "the", "Bahamas", "a", "visit"],
          hint: HINT,
          explanation: "Perfeito! “We visited the Bahamas.” Plural → the.",
          correction: "O certo é **We visited the Bahamas.** Plural → the.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Key West is in ",
          after: " Florida.",
          options: ["(sem artigo)", "the", "a"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Estados → Florida.",
          correction: "Quase! Estados → Florida.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We took a boat trip on ",
          after: " Gulf of Mexico. (artigo)",
          answer: "the",
          hint: HINT,
          explanation: "Isso! Golfos e mares → the.",
          correction: "A resposta é **the**. Golfos e mares → the.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The Mississippi is one of the longest rivers in the world.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm317S9.mp3"),
          options: [
            "The Mississippi is one of the longest rivers in the world.",
            "The Amazon is one of the longest rivers in the world.",
            "Mississippi is one of the longest rivers in the world.",
          ],
          correctAnswer: "The Mississippi is one of the longest rivers in the world.",
          hint: "Escute Mississippi / Amazon e o artigo.",
          explanation: "Ótimo ouvido! “The Mississippi is one of the longest rivers in the world.”",
          correction: "A frase é **The Mississippi is one of the longest rivers in the world.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We went hiking in ",
          after: " Rocky Mountains.",
          options: ["(sem artigo)", "the", "a"],
          correctAnswer: "the",
          hint: HINT,
          explanation: "Isso aí! Cadeia de montanhas → the. Lição completa! 🎉",
          correction: "Quase! Cadeia de montanhas → **the**.",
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

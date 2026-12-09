import createLessonScreen from "../../LessonScreen";

// Quantifiers (B1-B2), aula 4 (Plenty of, lots of, enough): quantidade suficiente ou grande.
// Set 29 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "plenty of = mais que suficiente · lots of = muitos · enough = suficiente (antes do substantivo: enough time; depois do adjetivo: old enough).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Relax. We have ",
          after: " of time.",
          options: ["enough", "many", "plenty"],
          correctAnswer: "plenty",
          hint: HINT,
          explanation: "Isso aí! Mais que suficiente → plenty of.",
          correction: "Quase! Mais que suficiente → **plenty** of.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Is there ",
          after: " food for everyone?",
          options: ["plenty", "enough", "many"],
          correctAnswer: "enough",
          hint: HINT,
          explanation: "Isso aí! Suficiente → enough.",
          correction: "Quase! Suficiente → **enough**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He's not old ",
          after: " to drive.",
          answer: "enough",
          hint: HINT,
          explanation: "Isso! old enough.",
          correction: "A resposta é **enough**. old enough.",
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
            ["plenty of time", "tempo de sobra"],
            ["lots of fun", "muita diversão"],
            ["enough money", "dinheiro suficiente"],
            ["big enough", "grande o suficiente"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Plenty, lots, enough.",
          correction: "Esse par não combina. plenty of time = tempo de sobra · lots of fun = muita diversão · enough money = dinheiro suficiente · big enough = grande o suficiente.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "There's plenty of parking at the mall.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm309S5.mp3"),
          options: [
            "There isn't enough parking at the mall.",
            "There's plenty of parking at the mall.",
            "There's plenty of parking at the beach.",
          ],
          correctAnswer: "There's plenty of parking at the mall.",
          hint: "Escute plenty / enough e mall / beach.",
          explanation: "Ótimo ouvido! “There's plenty of parking at the mall.”",
          correction: "A frase é **There's plenty of parking at the mall.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você tem dinheiro suficiente?",
          answer: ["Do", "you", "have", "enough", "money"],
          bank: ["Do", "you", "have", "enough", "money", "plenty", "much"],
          hint: HINT,
          explanation: "Perfeito! “Do you have enough money?” enough + substantivo.",
          correction: "O certo é **Do you have enough money?** enough + substantivo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This room isn't big ",
          after: " for four people.",
          options: ["plenty", "lots", "enough"],
          correctAnswer: "enough",
          hint: HINT,
          explanation: "Isso aí! Adjetivo + enough.",
          correction: "Quase! Adjetivo + **enough**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We had ",
          after: " of fun at the water park. (muita)",
          answer: "lots",
          hint: HINT,
          explanation: "Isso! lots of fun.",
          correction: "A resposta é **lots**. lots of fun.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We don't have enough chairs for everyone.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm309S9.mp3"),
          options: [
            "We don't have enough chairs for everyone.",
            "We have plenty of chairs for everyone.",
            "We don't have enough plates for everyone.",
          ],
          correctAnswer: "We don't have enough chairs for everyone.",
          hint: "Escute enough / plenty e chairs / plates.",
          explanation: "Ótimo ouvido! “We don't have enough chairs for everyone.”",
          correction: "A frase é **We don't have enough chairs for everyone.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Drink ",
          after: " of water. It's very hot today.",
          options: ["enough", "plenty", "much"],
          correctAnswer: "plenty",
          hint: HINT,
          explanation: "Isso aí! → plenty of water. Lição completa! 🎉",
          correction: "Quase! → **plenty** of water.",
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

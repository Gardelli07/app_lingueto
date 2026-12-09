import createLessonScreen from "../../LessonScreen";

// Comparatives & superlatives (advanced) (B1-B2), aula 5 (Getting + comparative): mudança gradual.
// Set 28 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "getting / becoming + comparativo and comparativo = cada vez mais: It's getting colder and colder. Prices are getting more and more expensive.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's getting ",
          after: " and colder.",
          options: ["cold", "coldest", "colder"],
          correctAnswer: "colder",
          hint: HINT,
          explanation: "Isso aí! → colder and colder.",
          correction: "Quase! → **colder** and colder.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Rent in Miami is getting ",
          after: " expensive.",
          options: ["more and more", "most and most", "more expensive"],
          correctAnswer: "more and more",
          hint: HINT,
          explanation: "Isso aí! Longo → more and more expensive.",
          correction: "Quase! Longo → **more and more** expensive.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Your English is getting ",
          after: " and better.",
          answer: "better",
          hint: HINT,
          explanation: "Isso! better and better.",
          correction: "A resposta é **better**. better and better.",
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
            ["bigger and bigger", "cada vez maior"],
            ["more and more popular", "cada vez mais popular"],
            ["worse and worse", "cada vez pior"],
            ["less and less", "cada vez menos"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Cada vez mais.",
          correction: "Esse par não combina. bigger and bigger = cada vez maior · more and more popular = cada vez mais popular · worse and worse = cada vez pior · less and less = cada vez menos.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The days are getting longer and longer.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm303S5.mp3"),
          options: [
            "The days are getting longer and longer.",
            "The days are getting shorter and shorter.",
            "The nights are getting longer and longer.",
          ],
          correctAnswer: "The days are getting longer and longer.",
          hint: "Escute longer / shorter e days / nights.",
          explanation: "Ótimo ouvido! “The days are getting longer and longer.”",
          correction: "A frase é **The days are getting longer and longer.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Está ficando cada vez mais quente.",
          answer: ["It's", "getting", "hotter", "and", "hotter"],
          bank: ["It's", "getting", "hotter", "and", "hotter", "more", "hottest"],
          hint: HINT,
          explanation: "Perfeito! “It's getting hotter and hotter.” getting + -er and -er.",
          correction: "O certo é **It's getting hotter and hotter.** getting + -er and -er.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The traffic is getting ",
          after: ".",
          options: ["bad and bad", "worst and worst", "worse and worse"],
          correctAnswer: "worse and worse",
          hint: HINT,
          explanation: "Isso aí! → worse and worse.",
          correction: "Quase! → **worse and worse**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Florida is becoming more and ",
          after: " popular with Brazilians.",
          answer: "more",
          hint: HINT,
          explanation: "Isso! more and more.",
          correction: "A resposta é **more**. more and more.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Learning English is getting easier and easier.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm303S9.mp3"),
          options: [
            "Learning English is getting harder and harder.",
            "Learning English is getting easier and easier.",
            "Learning Spanish is getting easier and easier.",
          ],
          correctAnswer: "Learning English is getting easier and easier.",
          hint: "Escute easier / harder e English / Spanish.",
          explanation: "Ótimo ouvido! “Learning English is getting easier and easier.”",
          correction: "A frase é **Learning English is getting easier and easier.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My grandfather is getting ",
          after: " every year.",
          options: ["weakest", "weak", "weaker"],
          correctAnswer: "weaker",
          hint: HINT,
          explanation: "Isso aí! → weaker. Lição completa! 🎉",
          correction: "Quase! → **weaker**.",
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

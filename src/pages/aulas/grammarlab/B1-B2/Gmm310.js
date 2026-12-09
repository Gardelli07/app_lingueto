import createLessonScreen from "../../LessonScreen";

// Quantifiers (B1-B2), aula 5 (Too much, too many, not enough): excesso e falta.
// Set 29 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "too much + incontáveis · too many + contáveis = demais (problema). not enough = não suficiente. too + adjetivo: too hot.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "There are too ",
          after: " cars on the road.",
          options: ["many", "much", "lot"],
          correctAnswer: "many",
          hint: HINT,
          explanation: "Isso aí! Contável → too many.",
          correction: "Quase! Contável → too **many**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I drank too ",
          after: " coffee. I can't sleep.",
          options: ["many", "enough", "much"],
          correctAnswer: "much",
          hint: HINT,
          explanation: "Isso aí! Incontável → too much.",
          correction: "Quase! Incontável → too **much**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "There aren't ",
          after: " seats for everyone.",
          answer: "enough",
          hint: HINT,
          explanation: "Isso! not enough.",
          correction: "A resposta é **enough**. not enough.",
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
            ["too much noise", "barulho demais"],
            ["too many people", "gente demais"],
            ["not enough time", "tempo insuficiente"],
            ["too expensive", "caro demais"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Excesso e falta.",
          correction: "Esse par não combina. too much noise = barulho demais · too many people = gente demais · not enough time = tempo insuficiente · too expensive = caro demais.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "There's too much sugar in this coffee.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm310S5.mp3"),
          options: [
            "There isn't enough sugar in this coffee.",
            "There's too much milk in this coffee.",
            "There's too much sugar in this coffee.",
          ],
          correctAnswer: "There's too much sugar in this coffee.",
          hint: "Escute too much / not enough e sugar / milk.",
          explanation: "Ótimo ouvido! “There's too much sugar in this coffee.”",
          correction: "A frase é **There's too much sugar in this coffee.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Tem turistas demais aqui.",
          answer: ["There", "are", "too", "many", "tourists", "here"],
          bank: ["There", "are", "too", "many", "tourists", "here", "much", "is"],
          hint: HINT,
          explanation: "Perfeito! “There are too many tourists here.” too many + contável.",
          correction: "O certo é **There are too many tourists here.** too many + contável.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You spend too ",
          after: " time on your phone.",
          options: ["much", "many", "enough"],
          correctAnswer: "much",
          hint: HINT,
          explanation: "Isso aí! Incontável → much.",
          correction: "Quase! Incontável → **much**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "This suitcase is ",
          after: " heavy. I can't carry it. (demais)",
          answer: "too",
          hint: HINT,
          explanation: "Isso! too heavy.",
          correction: "A resposta é **too**. too heavy.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I ate too many tacos last night.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm310S9.mp3"),
          options: [
            "I ate too much tacos last night.",
            "I ate too many tacos last night.",
            "I ate too many burgers last night.",
          ],
          correctAnswer: "I ate too many tacos last night.",
          hint: "Escute many / much e tacos / burgers.",
          explanation: "Ótimo ouvido! “I ate too many tacos last night.”",
          correction: "A frase é **I ate too many tacos last night.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We didn't have ",
          after: " money for the tickets.",
          options: ["too much", "too many", "enough"],
          correctAnswer: "enough",
          hint: HINT,
          explanation: "Isso aí! Falta → enough. Lição completa! 🎉",
          correction: "Quase! Falta → **enough**.",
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

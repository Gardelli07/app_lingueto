import createLessonScreen from "../../LessonScreen";

// Quantifiers (B1-B2), aula 2 (Few, a few): poucos (negativo) × alguns (positivo).
// Set 29 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**a few + contáveis = alguns (positivo, suficiente)**: I have a few friends here. few = poucos (negativo, quase nenhum): Few people came.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I have ",
          after: " friends here, so I'm not lonely.",
          options: ["few", "a few", "a little"],
          correctAnswer: "a few",
          hint: HINT,
          explanation: "Isso aí! Positivo → a few.",
          correction: "Quase! Positivo → **a few**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Very ",
          after: " people know about this beach. It's a secret.",
          options: ["few", "a few", "little"],
          correctAnswer: "few",
          hint: HINT,
          explanation: "Isso aí! Quase ninguém → few.",
          correction: "Quase! Quase ninguém → **few**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Can you wait a ",
          after: " minutes?",
          answer: "few",
          hint: HINT,
          explanation: "Isso! a few minutes.",
          correction: "A resposta é **few**. a few minutes.",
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
            ["a few", "alguns (positivo)"],
            ["few", "poucos (negativo)"],
            ["very few", "pouquíssimos"],
            ["quite a few", "bastantes"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Few × a few.",
          correction: "Esse par não combina. a few = alguns (positivo) · few = poucos (negativo) · very few = pouquíssimos · quite a few = bastantes.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'll be there in a few minutes.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm307S5.mp3"),
          options: [
            "I'll be there in a few hours.",
            "I'll be there in a few minutes.",
            "I'll be there in few minutes.",
          ],
          correctAnswer: "I'll be there in a few minutes.",
          hint: "Escute minutes / hours e a few / few.",
          explanation: "Ótimo ouvido! “I'll be there in a few minutes.”",
          correction: "A frase é **I'll be there in a few minutes.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu passei alguns dias em Miami.",
          answer: ["I", "spent", "a", "few", "days", "in", "Miami"],
          bank: ["I", "spent", "a", "few", "days", "in", "Miami", "little", "much"],
          hint: HINT,
          explanation: "Perfeito! “I spent a few days in Miami.” a few + contável.",
          correction: "O certo é **I spent a few days in Miami.** a few + contável.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He's not popular. He has ",
          after: " friends.",
          options: ["a few", "little", "few"],
          correctAnswer: "few",
          hint: HINT,
          explanation: "Isso aí! Negativo → few.",
          correction: "Quase! Negativo → **few**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "There are only a few tickets ",
          after: ". (sobrando)",
          answer: "left",
          hint: HINT,
          explanation: "Isso! a few tickets left.",
          correction: "A resposta é **left**. a few tickets left.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Few tourists visit this part of the island.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm307S9.mp3"),
          options: [
            "Few tourists visit this part of the island.",
            "A few tourists visit this part of the island.",
            "Few tourists visit this part of the city.",
          ],
          correctAnswer: "Few tourists visit this part of the island.",
          hint: "Escute Few / A few e island / city.",
          explanation: "Ótimo ouvido! “Few tourists visit this part of the island.”",
          correction: "A frase é **Few tourists visit this part of the island.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I need ",
          after: " more days to finish.",
          options: ["few", "a few", "a little"],
          correctAnswer: "a few",
          hint: HINT,
          explanation: "Isso aí! → a few. Lição completa! 🎉",
          correction: "Quase! → **a few**.",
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

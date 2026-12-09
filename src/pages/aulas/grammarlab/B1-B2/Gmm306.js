import createLessonScreen from "../../LessonScreen";

// Quantifiers (B1-B2), aula 1 (Much, many, a lot of): contáveis × incontáveis.
// Set 29 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "many + contáveis (people, cars) · much + incontáveis (money, time, water) · a lot of + os dois. Na afirmativa prefira a lot of.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How ",
          after: " money do you have?",
          options: ["many", "much", "lot"],
          correctAnswer: "much",
          hint: HINT,
          explanation: "Isso aí! Incontável → much.",
          correction: "Quase! Incontável → **much**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How ",
          after: " people live in Miami?",
          options: ["much", "a lot", "many"],
          correctAnswer: "many",
          hint: HINT,
          explanation: "Isso aí! Contável → many.",
          correction: "Quase! Contável → **many**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "There are a ",
          after: " of tourists in Orlando.",
          answer: "lot",
          instruction: "Complete: a ___ of.",
          hint: HINT,
          explanation: "Isso! a lot of.",
          correction: "A resposta é **lot**. a lot of.",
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
            ["How much", "water / time / money"],
            ["How many", "people / cars / days"],
            ["a lot of", "contáveis e incontáveis"],
            ["not much", "pouco (incontável)"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then what it goes with.",
          hint: HINT,
          explanation: "Mandou bem! Much × many.",
          correction: "Esse par não combina. How much = water / time / money · How many = people / cars / days · a lot of = contáveis e incontáveis · not much = pouco (incontável).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We don't have much time.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm306S5.mp3"),
          options: [
            "We don't have many times.",
            "We don't have much money.",
            "We don't have much time.",
          ],
          correctAnswer: "We don't have much time.",
          hint: "Escute much time / many times e time / money.",
          explanation: "Ótimo ouvido! “We don't have much time.”",
          correction: "A frase é **We don't have much time.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Quantas malas você tem?",
          answer: ["How", "many", "bags", "do", "you", "have"],
          bank: ["How", "many", "bags", "do", "you", "have", "much", "are"],
          hint: HINT,
          explanation: "Perfeito! “How many bags do you have?” Contável → many.",
          correction: "O certo é **How many bags do you have?** Contável → many.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I didn't buy ",
          after: " souvenirs.",
          options: ["many", "much", "a lot"],
          correctAnswer: "many",
          hint: HINT,
          explanation: "Isso aí! Contável → many.",
          correction: "Quase! Contável → **many**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "How ",
          after: " does this cost?",
          answer: "much",
          hint: HINT,
          explanation: "Isso! Preço → How much.",
          correction: "A resposta é **much**. Preço → How much.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "There were a lot of people at the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm306S9.mp3"),
          options: [
            "There were many people at the park.",
            "There were a lot of people at the beach.",
            "There weren't many people at the beach.",
          ],
          correctAnswer: "There were a lot of people at the beach.",
          hint: "Escute a lot of / many e beach / park.",
          explanation: "Ótimo ouvido! “There were a lot of people at the beach.”",
          correction: "A frase é **There were a lot of people at the beach.** Use o botão 0.5× para ouvir de novo.",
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
          after: " traffic in the morning?",
          options: ["many", "a lots", "much"],
          correctAnswer: "much",
          hint: HINT,
          explanation: "Isso aí! Incontável → much. Lição completa! 🎉",
          correction: "Quase! Incontável → **much**.",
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

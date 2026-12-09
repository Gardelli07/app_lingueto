import createLessonScreen from "../../LessonScreen";

// Quantifiers (B1-B2), aula 3 (Little, a little): pouco (negativo) × um pouco (positivo).
// Set 29 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**a little + incontáveis = um pouco (positivo)**: There's a little milk left. little = pouco (negativo): There's little hope.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "There's ",
          after: " milk left. Enough for coffee.",
          options: ["little", "a few", "a little"],
          correctAnswer: "a little",
          hint: HINT,
          explanation: "Isso aí! Positivo → a little.",
          correction: "Quase! Positivo → **a little**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "There's ",
          after: " hope. The situation is very bad.",
          options: ["little", "a little", "few"],
          correctAnswer: "little",
          hint: HINT,
          explanation: "Isso aí! Negativo → little.",
          correction: "Quase! Negativo → **little**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I speak a ",
          after: " Spanish.",
          answer: "little",
          hint: HINT,
          explanation: "Isso! a little.",
          correction: "A resposta é **little**. a little.",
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
            ["a little", "um pouco (positivo)"],
            ["little", "pouco (negativo)"],
            ["very little", "pouquíssimo"],
            ["a little bit", "um pouquinho"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Little × a little.",
          correction: "Esse par não combina. a little = um pouco (positivo) · little = pouco (negativo) · very little = pouquíssimo · a little bit = um pouquinho.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Could I have a little more coffee, please?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm308S5.mp3"),
          options: [
            "Could I have a little more coffee, please?",
            "Could I have a little more water, please?",
            "Could I have a few more coffee, please?",
          ],
          correctAnswer: "Could I have a little more coffee, please?",
          hint: "Escute coffee / water e a little / a few.",
          explanation: "Ótimo ouvido! “Could I have a little more coffee, please?”",
          correction: "A frase é **Could I have a little more coffee, please?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu tenho pouco tempo livre.",
          answer: ["I", "have", "very", "little", "free", "time"],
          bank: ["I", "have", "very", "little", "free", "time", "few", "much"],
          hint: HINT,
          explanation: "Perfeito! “I have very little free time.” very little + incontável.",
          correction: "O certo é **I have very little free time.** very little + incontável.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Add ",
          after: " salt to the water.",
          options: ["a few", "a little", "few"],
          correctAnswer: "a little",
          hint: HINT,
          explanation: "Isso aí! Incontável → a little.",
          correction: "Quase! Incontável → **a little**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "There was very ",
          after: " rain this summer. (negativo)",
          answer: "little",
          hint: HINT,
          explanation: "Isso! very little.",
          correction: "A resposta é **little**. very little.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I have a little money saved for the trip.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm308S9.mp3"),
          options: [
            "I have little money saved for the trip.",
            "I have a little money saved for the car.",
            "I have a little money saved for the trip.",
          ],
          correctAnswer: "I have a little money saved for the trip.",
          hint: "Escute a little / little e trip / car.",
          explanation: "Ótimo ouvido! “I have a little money saved for the trip.”",
          correction: "A frase é **I have a little money saved for the trip.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We have ",
          after: " time, so we must hurry.",
          options: ["little", "a little", "a few"],
          correctAnswer: "little",
          hint: HINT,
          explanation: "Isso aí! Negativo → little. Lição completa! 🎉",
          correction: "Quase! Negativo → **little**.",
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

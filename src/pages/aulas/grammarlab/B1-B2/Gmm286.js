import createLessonScreen from "../../LessonScreen";

// Gerunds & infinitives (B1-B2), aula 2 (Verb + to): want, decide, hope, plan, promise.
// Set 26 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Depois de want, decide, hope, plan, promise, need, agree, learn, would like, afford use to + verbo: We decided to leave.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We decided ",
          after: " early.",
          options: ["to leave", "leaving", "leave"],
          correctAnswer: "to leave",
          hint: HINT,
          explanation: "Isso aí! decide + to.",
          correction: "Quase! decide + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I hope ",
          after: " you again soon.",
          options: ["seeing", "to see", "see"],
          correctAnswer: "to see",
          hint: HINT,
          explanation: "Isso aí! hope + to.",
          correction: "Quase! hope + to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She promised ",
          after: " (call) me.",
          answer: "to call",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! promise + to call.",
          correction: "A resposta é **to call**. promise + to call.",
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
            ["want to", "querer"],
            ["decide to", "decidir"],
            ["hope to", "esperar"],
            ["plan to", "planejar"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Verbos + to.",
          correction: "Esse par não combina. want to = querer · decide to = decidir · hope to = esperar · plan to = planejar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We're planning to visit the Kennedy Space Center.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm286S5.mp3"),
          options: [
            "We're planning to visit the Kennedy Space Center.",
            "We're planning visiting the Kennedy Space Center.",
            "We're planning to visit the Miami Zoo.",
          ],
          correctAnswer: "We're planning to visit the Kennedy Space Center.",
          hint: "Escute to visit / visiting e o lugar.",
          explanation: "Ótimo ouvido! “We're planning to visit the Kennedy Space Center.”",
          correction: "A frase é **We're planning to visit the Kennedy Space Center.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu não posso pagar para ficar nesse hotel.",
          answer: ["I", "can't", "afford", "to", "stay", "at", "this", "hotel"],
          bank: [
            "I",
            "can't",
            "afford",
            "to",
            "stay",
            "at",
            "this",
            "hotel",
            "staying",
          ],
          hint: HINT,
          explanation: "Perfeito! “I can't afford to stay at this hotel.” afford + to.",
          correction: "O certo é **I can't afford to stay at this hotel.** afford + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "They agreed ",
          after: " us at the airport.",
          options: ["meeting", "meet", "to meet"],
          correctAnswer: "to meet",
          hint: HINT,
          explanation: "Isso aí! agree + to.",
          correction: "Quase! agree + to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I need ",
          after: " (buy) sunscreen.",
          answer: "to buy",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! need + to buy.",
          correction: "A resposta é **to buy**. need + to buy.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She learned to swim when she was five.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm286S9.mp3"),
          options: [
            "She learned swimming when she was five.",
            "She learned to swim when she was five.",
            "She learned to swim when she was nine.",
          ],
          correctAnswer: "She learned to swim when she was five.",
          hint: "Escute to swim / swimming e five / nine.",
          explanation: "Ótimo ouvido! “She learned to swim when she was five.”",
          correction: "A frase é **She learned to swim when she was five.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Would you like ",
          after: " something to drink?",
          options: ["having", "have", "to have"],
          correctAnswer: "to have",
          hint: HINT,
          explanation: "Isso aí! would like + to. Lição completa! 🎉",
          correction: "Quase! would like + to.",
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

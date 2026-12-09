import createLessonScreen from "../../LessonScreen";

// Phrasal verbs (B1-B2), aula 2 (Everyday phrasal verbs): get up, put on, take off, turn off.
// Set 31 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Do dia a dia**: get up (levantar) · put on (vestir) · take off (tirar a roupa / decolar) · turn on / off (ligar / desligar) · pick up (buscar, pegar).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Turn ",
          after: " the lights, please. It's late.",
          options: ["up", "off", "out"],
          correctAnswer: "off",
          hint: HINT,
          explanation: "Isso aí! Desligar → turn off.",
          correction: "Quase! Desligar → turn **off**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Put ",
          after: " your jacket. It's cold.",
          options: ["off", "up", "on"],
          correctAnswer: "on",
          hint: HINT,
          explanation: "Isso aí! Vestir → put on.",
          correction: "Quase! Vestir → put **on**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "What time do you usually get ",
          after: "?",
          answer: "up",
          hint: HINT,
          explanation: "Isso! Levantar → get up.",
          correction: "A resposta é **up**. Levantar → get up.",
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
            ["get up", "levantar"],
            ["put on", "vestir"],
            ["take off", "tirar / decolar"],
            ["pick up", "buscar"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Do dia a dia.",
          correction: "Esse par não combina. get up = levantar · put on = vestir · take off = tirar / decolar · pick up = buscar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The plane takes off at seven.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm321S5.mp3"),
          options: [
            "The plane takes off at seven.",
            "The plane takes off at eleven.",
            "The plane lands at seven.",
          ],
          correctAnswer: "The plane takes off at seven.",
          hint: "Escute seven / eleven e takes off / lands.",
          explanation: "Ótimo ouvido! “The plane takes off at seven.”",
          correction: "A frase é **The plane takes off at seven.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu vou te buscar no aeroporto.",
          answer: ["I'll", "pick", "you", "up", "at", "the", "airport"],
          bank: ["I'll", "pick", "you", "up", "at", "the", "airport", "off", "on"],
          hint: HINT,
          explanation: "Perfeito! “I'll pick you up at the airport.” pick + you + up.",
          correction: "O certo é **I'll pick you up at the airport.** pick + you + up.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Please take ",
          after: " your shoes before you come in.",
          options: ["on", "off", "up"],
          correctAnswer: "off",
          hint: HINT,
          explanation: "Isso aí! Tirar → take off.",
          correction: "Quase! Tirar → take **off**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Can you turn ",
          after: " the air conditioning? It's hot. (ligar)",
          answer: "on",
          hint: HINT,
          explanation: "Isso! Ligar → turn on.",
          correction: "A resposta é **on**. Ligar → turn on.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Don't forget to turn off the stove.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm321S9.mp3"),
          options: [
            "Don't forget to turn on the stove.",
            "Don't forget to turn off the stove.",
            "Don't forget to turn off the TV.",
          ],
          correctAnswer: "Don't forget to turn off the stove.",
          hint: "Escute off / on e stove / TV.",
          explanation: "Ótimo ouvido! “Don't forget to turn off the stove.”",
          correction: "A frase é **Don't forget to turn off the stove.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Hurry ",
          after: "! We're going to be late!",
          options: ["on", "off", "up"],
          correctAnswer: "up",
          hint: HINT,
          explanation: "Isso aí! Apressar → hurry up. Lição completa! 🎉",
          correction: "Quase! Apressar → hurry **up**.",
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

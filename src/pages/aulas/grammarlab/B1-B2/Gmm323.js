import createLessonScreen from "../../LessonScreen";

// Phrasal verbs (B1-B2), aula 4 (Inseparable): look after, get on with, run into.
// Set 31 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Inseparáveis**: o objeto sempre vem depois da partícula: look after the kids · run into a friend · get on the bus · look for my keys.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ran ",
          after: " an old friend at the mall.",
          options: ["out", "on", "into"],
          correctAnswer: "into",
          hint: HINT,
          explanation: "Isso aí! Encontrar por acaso → ran into.",
          correction: "Quase! Encontrar por acaso → ran **into**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Who looks ",
          after: " the kids when you're at work?",
          options: ["for", "up", "after"],
          correctAnswer: "after",
          hint: HINT,
          explanation: "Isso aí! Cuidar → looks after.",
          correction: "Quase! Cuidar → looks **after**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'm looking ",
          after: " my keys. Have you seen them?",
          answer: "for",
          hint: HINT,
          explanation: "Isso! Procurar → looking for.",
          correction: "A resposta é **for**. Procurar → looking for.",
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
            ["run into", "encontrar por acaso"],
            ["look after", "cuidar de"],
            ["look for", "procurar"],
            ["get on", "subir (ônibus, avião)"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Inseparáveis.",
          correction: "Esse par não combina. run into = encontrar por acaso · look after = cuidar de · look for = procurar · get on = subir (ônibus, avião).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We got on the bus to South Beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm323S5.mp3"),
          options: [
            "We got on the bus to South Beach.",
            "We got off the bus at South Beach.",
            "We got on the train to South Beach.",
          ],
          correctAnswer: "We got on the bus to South Beach.",
          hint: "Escute on / off e bus / train.",
          explanation: "Ótimo ouvido! “We got on the bus to South Beach.”",
          correction: "A frase é **We got on the bus to South Beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu estou procurando meu passaporte.",
          answer: ["I'm", "looking", "for", "my", "passport"],
          bank: ["I'm", "looking", "for", "my", "passport", "after", "at"],
          hint: HINT,
          explanation: "Perfeito! “I'm looking for my passport.” look for + objeto.",
          correction: "O certo é **I'm looking for my passport.** look for + objeto.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She takes ",
          after: " her mother. They look the same.",
          options: ["off", "after", "on"],
          correctAnswer: "after",
          hint: HINT,
          explanation: "Isso aí! Parecer com → takes after.",
          correction: "Quase! Parecer com → takes **after**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We need to get ",
          after: " the plane now. (embarcar)",
          answer: "on",
          hint: HINT,
          explanation: "Isso! Embarcar → get on.",
          correction: "A resposta é **on**. Embarcar → get on.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I ran into my boss at the supermarket.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm323S9.mp3"),
          options: [
            "I ran into my teacher at the supermarket.",
            "I ran into my boss at the beach.",
            "I ran into my boss at the supermarket.",
          ],
          correctAnswer: "I ran into my boss at the supermarket.",
          hint: "Escute boss / teacher e supermarket / beach.",
          explanation: "Ótimo ouvido! “I ran into my boss at the supermarket.”",
          correction: "A frase é **I ran into my boss at the supermarket.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Can you look ",
          after: " my cat while I'm on vacation?",
          options: ["into", "after", "out"],
          correctAnswer: "after",
          hint: HINT,
          explanation: "Isso aí! Cuidar → look after. Lição completa! 🎉",
          correction: "Quase! Cuidar → look **after**.",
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

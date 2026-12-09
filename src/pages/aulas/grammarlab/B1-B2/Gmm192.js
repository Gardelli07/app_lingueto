import createLessonScreen from "../../LessonScreen";

// Ability & permission (B1-B2), aula 1 (Can / can't): habilidade no presente.
// Set 12 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**can / can't + verbo (sem to, sem -s)**: habilidade no presente. She can speak three languages.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She ",
          after: " speak three languages.",
          options: ["cans", "can", "can to"],
          correctAnswer: "can",
          hint: HINT,
          explanation: "Isso aí! can + verbo, sem -s.",
          correction: "Quase! **can** + verbo, sem -s.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " swim. I never learned.",
          options: ["don't can", "not can", "can't"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Negativa → can't.",
          correction: "Quase! Negativa → **can't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Can you ",
          after: " (play) the guitar?",
          answer: "play",
          hint: HINT,
          explanation: "Isso! Can + verbo na forma base: play.",
          correction: "A resposta é **play**. Can + verbo na forma base: play.",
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
            ["I can cook.", "Eu sei cozinhar."],
            ["She can't drive.", "Ela não sabe dirigir."],
            ["Can you ski?", "Você sabe esquiar?"],
            ["He can run fast.", "Ele consegue correr rápido."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Can = saber / conseguir.",
          correction: "Esse par não combina. I can cook. = Eu sei cozinhar. · She can't drive. = Ela não sabe dirigir. · Can you ski? = Você sabe esquiar? · He can run fast. = Ele consegue correr rápido..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Can you speak Spanish?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm192S5.mp3"),
          options: [
            "Can you speak Spanish?",
            "Could you speak Spanish?",
            "Can you speak English?",
          ],
          correctAnswer: "Can you speak Spanish?",
          hint: "Escute Can / Could e o idioma.",
          explanation: "Ótimo ouvido! “Can you speak Spanish?”",
          correction: "A frase é **Can you speak Spanish?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Meu irmão sabe tocar piano.",
          answer: ["My", "brother", "can", "play", "the", "piano"],
          bank: ["My", "brother", "can", "play", "the", "piano", "cans", "plays"],
          hint: HINT,
          explanation: "Perfeito! “My brother can play the piano.” can + verbo base.",
          correction: "O certo é **My brother can play the piano.** can + verbo base.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My grandmother ",
          after: " use a smartphone. She's amazing!",
          options: ["cans", "can to", "can"],
          correctAnswer: "can",
          hint: HINT,
          explanation: "Isso aí! can + use.",
          correction: "Quase! **can** + use.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I can't ",
          after: " (hear) you. The music is too loud.",
          answer: "hear",
          hint: HINT,
          explanation: "Isso! can't + hear.",
          correction: "A resposta é **hear**. can't + hear.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I can't find my keys.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm192S9.mp3"),
          options: [
            "I can find my keys.",
            "I can't find my keys.",
            "I can't find my kids.",
          ],
          correctAnswer: "I can't find my keys.",
          hint: "Escute can / can't (o t final é fraco!) e keys / kids.",
          explanation: "Ótimo ouvido! “I can't find my keys.”",
          correction: "A frase é **I can't find my keys.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " you help me with this box?",
          options: ["Can", "Do", "Are"],
          correctAnswer: "Can",
          hint: HINT,
          explanation: "Isso aí! Pedido → Can you…? Lição completa! 🎉",
          correction: "Quase! Pedido → **Can** you…?",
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

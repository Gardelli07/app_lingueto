import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 3 (Present perfect): Sets 4, 5, 6, 7.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Present perfect**: experiência, resultado, até agora (I've been to Miami). Past simple com tempo definido (I went last year). Present perfect continuous: duração até agora (I've been waiting for an hour). for / since · just / already / yet.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Have you ever ",
          after: " to Key West?",
          options: ["went", "go", "been"],
          correctAnswer: "been",
          hint: HINT,
          explanation: "Isso aí! Experiência → been.",
          correction: "Quase! Experiência → **been**.",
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
          after: " here since 2020.",
          options: ["have lived", "live", "lived"],
          correctAnswer: "have lived",
          hint: HINT,
          explanation: "Isso aí! Até agora → have lived.",
          correction: "Quase! Até agora → **have lived**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I haven't finished my homework ",
          after: ". (ainda)",
          answer: "yet",
          hint: HINT,
          explanation: "Isso! yet.",
          correction: "A resposta é **yet**. yet.",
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
            ["for", "two hours"],
            ["since", "Monday"],
            ["just", "acabou de"],
            ["already", "já"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its match.",
          hint: HINT,
          explanation: "Mandou bem! Present perfect.",
          correction: "Esse par não combina. for = two hours · since = Monday · just = acabou de · already = já.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I've been waiting for over an hour!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm343S5.mp3"),
          options: [
            "I've been waiting for over two hours!",
            "I waited for over an hour!",
            "I've been waiting for over an hour!",
          ],
          correctAnswer: "I've been waiting for over an hour!",
          hint: "Escute an hour / two hours e o tempo.",
          explanation: "Ótimo ouvido! “I've been waiting for over an hour!”",
          correction: "A frase é **I've been waiting for over an hour!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu acabei de chegar.",
          answer: ["I", "have", "just", "arrived"],
          bank: ["I", "have", "just", "arrived", "arrive", "yet"],
          hint: HINT,
          explanation: "Perfeito! “I have just arrived.” just.",
          correction: "O certo é **I have just arrived.** just.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She ",
          after: " her phone. She can't find it.",
          options: ["lost", "has lost", "loses"],
          correctAnswer: "has lost",
          hint: HINT,
          explanation: "Isso aí! Resultado agora → has lost.",
          correction: "Quase! Resultado agora → **has lost**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "How long have you been ",
          after: " (study) English?",
          answer: "studying",
          hint: HINT,
          explanation: "Isso! been studying.",
          correction: "A resposta é **studying**. been studying.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We've already visited three theme parks.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm343S9.mp3"),
          options: [
            "We've already visited two theme parks.",
            "We've already visited three theme parks.",
            "We haven't visited any theme parks yet.",
          ],
          correctAnswer: "We've already visited three theme parks.",
          hint: "Escute three / two e already / yet.",
          explanation: "Ótimo ouvido! “We've already visited three theme parks.”",
          correction: "A frase é **We've already visited three theme parks.** Use o botão 0.5× para ouvir de novo.",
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
          after: " him yesterday.",
          options: ["have seen", "have saw", "saw"],
          correctAnswer: "saw",
          hint: HINT,
          explanation: "Isso aí! Tempo definido → saw. Lição completa! 🎉",
          correction: "Quase! Tempo definido → **saw**.",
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

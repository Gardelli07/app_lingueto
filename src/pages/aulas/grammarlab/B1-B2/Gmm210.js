import createLessonScreen from "../../LessonScreen";

// SET 14 (B1-B2), aula 5 (Deduction about now): must be + -ing.
// Set 14 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Dedução sobre algo acontecendo agora**: must / might / can't + be + -ing: The lights are off. They must be sleeping.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The lights are off. They ",
          after: " sleeping.",
          options: ["must be", "must", "must to be"],
          correctAnswer: "must be",
          hint: HINT,
          explanation: "Isso aí! Agora → must be sleeping.",
          correction: "Quase! Agora → **must be** sleeping.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She isn't answering. She ",
          after: " driving.",
          options: ["might", "might be", "might is"],
          correctAnswer: "might be",
          hint: HINT,
          explanation: "Isso aí! Talvez agora → might be driving.",
          correction: "Quase! Talvez agora → **might be** driving.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He's wearing a suit. He must be ",
          after: " (go) to a job interview.",
          answer: "going",
          hint: HINT,
          explanation: "Isso! must be + going.",
          correction: "A resposta é **going**. must be + going.",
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
            ["They must be sleeping.", "Eles devem estar dormindo."],
            ["She might be working.", "Ela talvez esteja trabalhando."],
            ["He can't be joking.", "Ele não pode estar brincando."],
            ["You must be joking!", "Você só pode estar brincando!"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Dedução sobre agora.",
          correction: "Esse par não combina. They must be sleeping. = Eles devem estar dormindo. · She might be working. = Ela talvez esteja trabalhando. · He can't be joking. = Ele não pode estar brincando. · You must be joking! = Você só pode estar brincando!.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You must be joking!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm210S5.mp3"),
          options: [
            "You can't be joking!",
            "You might be joking!",
            "You must be joking!",
          ],
          correctAnswer: "You must be joking!",
          hint: "Escute must / can't / might.",
          explanation: "Ótimo ouvido! “You must be joking!”",
          correction: "A frase é **You must be joking!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela deve estar estudando.",
          answer: ["She", "must", "be", "studying"],
          bank: ["She", "must", "be", "studying", "study", "is"],
          hint: HINT,
          explanation: "Perfeito! “She must be studying.” Agora → must be + -ing.",
          correction: "O certo é **She must be studying.** Agora → must be + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " be working. It's Sunday and the office is closed.",
          options: ["must", "can't", "might"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Domingo, fechado → can't be working.",
          correction: "Quase! Domingo, fechado → **can't** be working.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I can hear music. The neighbours must be ",
          after: " (have) a party.",
          answer: "having",
          hint: HINT,
          explanation: "Isso! must be + having.",
          correction: "A resposta é **having**. must be + having.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They might be waiting for us at the station.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm210S9.mp3"),
          options: [
            "They might be waiting for us at the station.",
            "They must be waiting for us at the station.",
            "They might be waiting for us at the airport.",
          ],
          correctAnswer: "They might be waiting for us at the station.",
          hint: "Escute might / must e station / airport.",
          explanation: "Ótimo ouvido! “They might be waiting for us at the station.”",
          correction: "A frase é **They might be waiting for us at the station.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Everyone is laughing. Joe ",
          after: " telling one of his stories.",
          options: ["must", "can't be", "must be"],
          correctAnswer: "must be",
          hint: HINT,
          explanation: "Isso aí! Todos rindo → must be telling. Lição completa! 🎉",
          correction: "Quase! Todos rindo → **must be** telling.",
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

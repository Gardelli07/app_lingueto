import createLessonScreen from "../../LessonScreen";

// Present perfect continuous (B1-B2), aula 1 (Form): have / has been + -ing.
// Set 7 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5 tipos
// do Grammar Lab alternados, uma pergunta por slide. O combo e o XP seguem de
// um slide para o outro (ComboSlide). `explanation` e o texto do acerto
// (guardado, o painel de acerto nao mostra texto); `correction` e o do erro
// (aceita **destaque**).
const FORM_HINT =
  "**have / has + been + -ing**: I've been waiting · She's been working. Ação que começou no passado e continua (ou acabou de parar).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I've been ",
          after: " for the bus for 20 minutes.",
          options: ["waited", "waiting", "wait"],
          correctAnswer: "waiting",
          hint: FORM_HINT,
          explanation: "Isso aí! have been + waiting.",
          correction: "Quase! Depois de been, use o verbo com **-ing**.",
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
          after: " been working since 8 a.m.",
          options: ["has", "have", "is"],
          correctAnswer: "has",
          hint: FORM_HINT,
          explanation: "Mandou bem! She → has been.",
          correction: "Quase! Com she / he / it: **has been**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They have been ",
          after: " (play) football all afternoon.",
          answer: "playing",
          hint: FORM_HINT,
          explanation: "Isso! been + playing.",
          correction: "A palavra certa é **playing**.",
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
            ["I've been waiting.", "Estou esperando (há um tempo)."],
            ["It's been raining.", "Tem chovido."],
            ["She's been studying.", "Ela tem estudado."],
            ["We've been working.", "Estamos trabalhando (há um tempo)."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: FORM_HINT,
          explanation: "Perfeito! Ação que começou antes e continua.",
          correction:
            "Esse par não combina. Repare no sujeito: **I / It / She / We**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It's been raining all day.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm159S5.mp3"),
          options: [
            "It's been raining all week.",
            "It was raining all day.",
            "It's been raining all day.",
          ],
          correctAnswer: "It's been raining all day.",
          hint: "Escute **It's been** ou **It was**, e o final: **day** ou **week**.",
          explanation: "Ótimo ouvido! “It's been raining all day.”",
          correction:
            "A frase é **It's been raining all day.** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu tenho estudado muito.",
          answer: ["I've", "been", "studying", "a", "lot"],
          bank: ["I've", "been", "studying", "a", "lot", "studied", "being"],
          hint: FORM_HINT,
          explanation: "Muito bem! “I've been studying a lot.”",
          correction: "O certo é **I've been studying a lot.**",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We haven't been ",
          after: " well recently.",
          options: ["slept", "sleeping", "sleep"],
          correctAnswer: "sleeping",
          hint: FORM_HINT,
          explanation: "Isso aí! Negativa: haven't been + sleeping.",
          correction: "Quase! **haven't been + -ing**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He's been ",
          after: " (cook) since 6 o'clock.",
          answer: "cooking",
          hint: FORM_HINT,
          explanation: "Isso! been + cooking.",
          correction: "A resposta é **cooking**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She's been working too hard.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm159S9.mp3"),
          options: [
            "She's been walking too far.",
            "She was working too hard.",
            "She's been working too hard.",
          ],
          correctAnswer: "She's been working too hard.",
          hint: "Escute **working** ou **walking**, e **She's been** ou **She was**.",
          explanation: "Perfeito! “She's been working too hard.”",
          correction:
            "A frase é **She's been working too hard.** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Have you been ",
          after: " to my messages?",
          options: ["listening", "listened", "listen"],
          correctAnswer: "listening",
          hint: FORM_HINT,
          explanation:
            "Mandou bem! Have you been listening? Lição completa! 🎉",
          correction: "Quase lá! **Have you been + -ing**.",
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

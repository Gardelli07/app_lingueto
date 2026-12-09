import createLessonScreen from "../../LessonScreen";

// Phrasal verbs (B1-B2), aula 3 (Separable): objeto no meio ou no fim · pronome no meio.
// Set 31 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Separáveis**: o objeto pode ficar no meio ou no fim: Turn the TV off / Turn off the TV. Com pronome (it, them, her), SEMPRE no meio: Turn it off. (não ~~turn off it~~)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The TV is too loud. Turn ",
          after: ".",
          options: ["it off", "off it", "it of"],
          correctAnswer: "it off",
          hint: HINT,
          explanation: "Isso aí! Pronome no meio → turn it off.",
          correction: "Quase! Pronome no meio → turn **it off**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wrote the number down. / I wrote ",
          after: " the number.",
          options: ["down", "up", "off"],
          correctAnswer: "down",
          hint: HINT,
          explanation: "Isso aí! Separável → wrote down the number.",
          correction: "Quase! Separável → wrote **down** the number.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Where are my glasses? I need to put ",
          after: " on. (pronome para glasses)",
          answer: "them",
          hint: HINT,
          explanation: "Isso! put them on.",
          correction: "A resposta é **them**. put them on.",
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
            ["Turn it off.", "Desliga isso."],
            ["Pick her up.", "Busca ela."],
            ["Try it on.", "Experimenta."],
            ["Throw them away.", "Joga fora."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Pronome no meio.",
          correction: "Esse par não combina. Turn it off. = Desliga isso. · Pick her up. = Busca ela. · Try it on. = Experimenta. · Throw them away. = Joga fora..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Can I try these shoes on?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm322S5.mp3"),
          options: [
            "Can I try on these shoes?",
            "Can I try these sandals on?",
            "Can I try these shoes on?",
          ],
          correctAnswer: "Can I try these shoes on?",
          hint: "Escute a ordem e shoes / sandals.",
          explanation: "Ótimo ouvido! “Can I try these shoes on?”",
          correction: "A frase é **Can I try these shoes on?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Joga isso fora.",
          answer: ["Throw", "it", "away"],
          bank: ["Throw", "it", "away", "out", "off"],
          hint: HINT,
          explanation: "Perfeito! “Throw it away.” Pronome no meio.",
          correction: "O certo é **Throw it away.** Pronome no meio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This shirt is nice. Can I try ",
          after: "?",
          options: ["on it", "it on", "it in"],
          correctAnswer: "it on",
          hint: HINT,
          explanation: "Isso aí! Pronome no meio → try it on.",
          correction: "Quase! Pronome no meio → try **it on**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'll pick you ",
          after: " at 8.",
          answer: "up",
          hint: HINT,
          explanation: "Isso! pick you up.",
          correction: "A resposta é **up**. pick you up.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Please fill this form in.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm322S9.mp3"),
          options: [
            "Please fill this form in.",
            "Please fill in this form.",
            "Please fill this paper in.",
          ],
          correctAnswer: "Please fill this form in.",
          hint: "Escute a ordem e form / paper.",
          explanation: "Ótimo ouvido! “Please fill this form in.”",
          correction: "A frase é **Please fill this form in.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't throw ",
          after: "! I still need them.",
          options: ["away them", "them away", "them of"],
          correctAnswer: "them away",
          hint: HINT,
          explanation: "Isso aí! Pronome no meio → throw them away. Lição completa! 🎉",
          correction: "Quase! Pronome no meio → throw **them away**.",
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

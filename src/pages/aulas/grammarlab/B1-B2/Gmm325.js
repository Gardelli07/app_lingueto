import createLessonScreen from "../../LessonScreen";

// Phrasal verbs (B1-B2), aula 6 (Phrasal verbs at work): set up, carry out, follow up, deal with.
// Set 31 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**No trabalho**: set up (montar, organizar) · carry out (realizar) · follow up (dar seguimento) · deal with (lidar com) · put off (adiar) · fill in / out (preencher).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll follow ",
          after: " on that tomorrow.",
          options: ["out", "off", "up"],
          correctAnswer: "up",
          hint: HINT,
          explanation: "Isso aí! Dar seguimento → follow up.",
          correction: "Quase! Dar seguimento → follow **up**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Can you deal ",
          after: " this customer, please?",
          options: ["for", "with", "to"],
          correctAnswer: "with",
          hint: HINT,
          explanation: "Isso aí! Lidar com → deal with.",
          correction: "Quase! Lidar com → deal **with**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We need to set ",
          after: " a meeting with the client.",
          answer: "up",
          hint: HINT,
          explanation: "Isso! Organizar → set up.",
          correction: "A resposta é **up**. Organizar → set up.",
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
            ["set up", "organizar, montar"],
            ["carry out", "realizar"],
            ["follow up", "dar seguimento"],
            ["put off", "adiar"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! No trabalho.",
          correction: "Esse par não combina. set up = organizar, montar · carry out = realizar · follow up = dar seguimento · put off = adiar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The meeting has been put off until Friday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm325S5.mp3"),
          options: [
            "The meeting has been put off until Friday.",
            "The meeting has been put off until Monday.",
            "The meeting has been set up for Friday.",
          ],
          correctAnswer: "The meeting has been put off until Friday.",
          hint: "Escute Friday / Monday e put off / set up.",
          explanation: "Ótimo ouvido! “The meeting has been put off until Friday.”",
          correction: "A frase é **The meeting has been put off until Friday.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Por favor, preencha este formulário.",
          answer: ["Please", "fill", "out", "this", "form"],
          bank: ["Please", "fill", "out", "this", "form", "up", "in it"],
          hint: HINT,
          explanation: "Perfeito! “Please fill out this form.” fill out.",
          correction: "O certo é **Please fill out this form.** fill out.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The company carried ",
          after: " a survey of its customers.",
          options: ["up", "on", "out"],
          correctAnswer: "out",
          hint: HINT,
          explanation: "Isso aí! Realizar → carried out.",
          correction: "Quase! Realizar → carried **out**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Don't put ",
          after: " until tomorrow what you can do today. (adiar)",
          answer: "off",
          hint: HINT,
          explanation: "Isso! Adiar → put off.",
          correction: "A resposta é **off**. Adiar → put off.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'll get back to you by the end of the day.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm325S9.mp3"),
          options: [
            "I'll get back to you by the end of the day.",
            "I'll get back to you by the end of the week.",
            "I'll get back with you by the end of the day.",
          ],
          correctAnswer: "I'll get back to you by the end of the day.",
          hint: "Escute day / week e to / with.",
          explanation: "Ótimo ouvido! “I'll get back to you by the end of the day.”",
          correction: "A frase é **I'll get back to you by the end of the day.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He has to deal ",
          after: " a lot of complaints.",
          options: ["for", "with", "to"],
          correctAnswer: "with",
          hint: HINT,
          explanation: "Isso aí! → deal with. Lição completa! 🎉",
          correction: "Quase! → deal **with**.",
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

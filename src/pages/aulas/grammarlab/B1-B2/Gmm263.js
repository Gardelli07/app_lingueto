import createLessonScreen from "../../LessonScreen";

// Reported speech: statements (B1-B2), aula 4 (Time & place changes): today → that day, here → there.
// Set 22 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Tempo e lugar mudam**: today → that day · tomorrow → the next day · yesterday → the day before · now → then · here → there · this → that.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I'm leaving tomorrow.” → He said he was leaving ",
          after: ".",
          options: ["tomorrow", "yesterday", "the next day"],
          correctAnswer: "the next day",
          hint: HINT,
          explanation: "Isso aí! tomorrow → the next day.",
          correction: "Quase! tomorrow → **the next day**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I saw her yesterday.” → He said he'd seen her ",
          after: ".",
          options: ["yesterday", "the day before", "the next day"],
          correctAnswer: "the day before",
          hint: HINT,
          explanation: "Isso aí! yesterday → the day before.",
          correction: "Quase! yesterday → **the day before**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“I live here.” → She said she lived ",
          after: ".",
          answer: "there",
          hint: HINT,
          explanation: "Isso! here → there.",
          correction: "A resposta é **there**. here → there.",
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
            ["today", "that day"],
            ["tomorrow", "the next day"],
            ["yesterday", "the day before"],
            ["now", "then"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its reported form.",
          hint: HINT,
          explanation: "Mandou bem! Mudanças de tempo.",
          correction: "Esse par não combina. today = that day · tomorrow = the next day · yesterday = the day before · now = then.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She said she would finish the report the next day.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm263S5.mp3"),
          options: [
            "She said she would finish the report that day.",
            "She said she would finish the project the next day.",
            "She said she would finish the report the next day.",
          ],
          correctAnswer: "She said she would finish the report the next day.",
          hint: "Escute the next day / that day e report / project.",
          explanation: "Ótimo ouvido! “She said she would finish the report the next day.”",
          correction: "A frase é **She said she would finish the report the next day.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele disse que estava ocupado naquele dia.",
          answer: ["He", "said", "he", "was", "busy", "that", "day"],
          bank: ["He", "said", "he", "was", "busy", "that", "day", "today", "is"],
          hint: HINT,
          explanation: "Perfeito! “He said he was busy that day.” today → that day.",
          correction: "O certo é **He said he was busy that day.** today → that day.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I love this place.” → She said she loved ",
          after: " place.",
          options: ["this", "that", "these"],
          correctAnswer: "that",
          hint: HINT,
          explanation: "Isso aí! this → that.",
          correction: "Quase! this → **that**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“I'm busy now.” → He said he was busy ",
          after: ".",
          answer: "then",
          hint: HINT,
          explanation: "Isso! now → then.",
          correction: "A resposta é **then**. now → then.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He told me he had arrived the day before.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm263S9.mp3"),
          options: [
            "He told me he had arrived the day before.",
            "He told me he would arrive the next day.",
            "He told me he had arrived that day.",
          ],
          correctAnswer: "He told me he had arrived the day before.",
          hint: "Escute com atenção o tempo.",
          explanation: "Ótimo ouvido! “He told me he had arrived the day before.”",
          correction: "A frase é **He told me he had arrived the day before.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“We'll meet here next week.” → They said they would meet ",
          after: " the following week.",
          options: ["here", "there", "where"],
          correctAnswer: "there",
          hint: HINT,
          explanation: "Isso aí! here → there. Lição completa! 🎉",
          correction: "Quase! here → **there**.",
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

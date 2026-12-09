import createLessonScreen from "../../LessonScreen";

// Reported speech: statements (B1-B2), aula 3 (Modals in reported speech): will → would, can → could, must → had to.
// Set 22 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Modais mudam**: will → would · can → could · must → had to · may → might. “I'll call.” → She said she would call.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I'll call you.” → She said she ",
          after: " call me.",
          options: ["will", "would", "could"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! will → would.",
          correction: "Quase! will → **would**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I can swim.” → He said he ",
          after: " swim.",
          options: ["can", "would", "could"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! can → could.",
          correction: "Quase! can → **could**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“I must go.” → She said she ",
          after: " to go. (passado de have)",
          answer: "had",
          hint: HINT,
          explanation: "Isso! must → had to.",
          correction: "A resposta é **had**. must → had to.",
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
            ["will", "would"],
            ["can", "could"],
            ["must", "had to"],
            ["may", "might"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a verb, then its reported form.",
          hint: HINT,
          explanation: "Mandou bem! Modais no discurso indireto.",
          correction: "Esse par não combina. will = would · can = could · must = had to · may = might.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He said he would help us tomorrow.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm262S5.mp3"),
          options: [
            "He said he will help us tomorrow.",
            "He said he would help us tomorrow.",
            "He said he could help us tomorrow.",
          ],
          correctAnswer: "He said he would help us tomorrow.",
          hint: "Escute would / will / could.",
          explanation: "Ótimo ouvido! “He said he would help us tomorrow.”",
          correction: "A frase é **He said he would help us tomorrow.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela disse que não podia vir.",
          answer: ["She", "said", "she", "couldn't", "come"],
          bank: ["She", "said", "she", "couldn't", "come", "can't", "told"],
          hint: HINT,
          explanation: "Perfeito! “She said she couldn't come.” can't → couldn't.",
          correction: "O certo é **She said she couldn't come.** can't → couldn't.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“It may rain.” → They said it ",
          after: " rain.",
          options: ["may", "must", "might"],
          correctAnswer: "might",
          hint: HINT,
          explanation: "Isso aí! may → might.",
          correction: "Quase! may → **might**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“I won't be late.” → He promised he ",
          after: " (not) be late.",
          answer: "would not",
          instruction: "Type 2 words, without contractions.",
          hint: HINT,
          explanation: "Isso! won't → would not.",
          correction: "A resposta é **would not**. won't → would not.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She told me she had to work on Saturday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm262S9.mp3"),
          options: [
            "She told me she had to work on Saturday.",
            "She told me she must work on Saturday.",
            "She told me she had to work on Sunday.",
          ],
          correctAnswer: "She told me she had to work on Saturday.",
          hint: "Escute had to / must e Saturday / Sunday.",
          explanation: "Ótimo ouvido! “She told me she had to work on Saturday.”",
          correction: "A frase é **She told me she had to work on Saturday.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“We can't stay.” → They said they ",
          after: " stay.",
          options: ["couldn't", "can't", "wouldn't"],
          correctAnswer: "couldn't",
          hint: HINT,
          explanation: "Isso aí! can't → couldn't. Lição completa! 🎉",
          correction: "Quase! can't → **couldn't**.",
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

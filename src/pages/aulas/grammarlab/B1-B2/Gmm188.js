import createLessonScreen from "../../LessonScreen";

// Future continuous & future perfect (B1-B2), aula 3 (Future perfect): will have + particípio.
// Set 11 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**will have + particípio**: ação que vai estar concluída antes de um momento do futuro. By 2030, I'll have finished my degree.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By 2030, I'll have ",
          after: " my degree.",
          options: ["finished", "finish", "finishing"],
          correctAnswer: "finished",
          hint: HINT,
          explanation: "Isso aí! will have + finished.",
          correction: "Quase! will have + **finished**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By Friday, we ",
          after: " the project.",
          options: ["will complete yesterday", "will have completed", "completed"],
          correctAnswer: "will have completed",
          hint: HINT,
          explanation: "Isso aí! Concluído até sexta → will have completed.",
          correction: "Quase! Concluído até sexta → **will have completed**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She will have ",
          after: " (leave) by the time you get there.",
          answer: "left",
          hint: HINT,
          explanation: "Isso! leave → left → left.",
          correction: "A resposta é **left**. leave → left → left.",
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
            ["I'll have finished.", "Vou ter terminado."],
            ["She'll have left.", "Ela vai ter saído."],
            ["We won't have eaten.", "Não vamos ter comido."],
            ["They'll have arrived.", "Eles vão ter chegado."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Frases no future perfect.",
          correction: "Esse par não combina. I'll have finished. = Vou ter terminado. · She'll have left. = Ela vai ter saído. · We won't have eaten. = Não vamos ter comido. · They'll have arrived. = Eles vão ter chegado..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By next year, I'll have saved enough money.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm188S5.mp3"),
          options: [
            "By next month, I'll have saved enough money.",
            "By next year, I'll have spent all my money.",
            "By next year, I'll have saved enough money.",
          ],
          correctAnswer: "By next year, I'll have saved enough money.",
          hint: "Escute year / month e saved / spent.",
          explanation: "Ótimo ouvido! “By next year, I'll have saved enough money.”",
          correction: "A frase é **By next year, I'll have saved enough money.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Até as seis eu vou ter terminado.",
          answer: ["I'll", "have", "finished", "by", "six"],
          bank: ["I'll", "have", "finished", "by", "six", "until", "finish"],
          hint: HINT,
          explanation: "Perfeito! “I'll have finished by six.” will have + particípio + by.",
          correction: "O certo é **I'll have finished by six.** will have + particípio + by.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By the end of the year, they ",
          after: " 1,000 cars.",
          options: ["sell", "sold", "will have sold"],
          correctAnswer: "will have sold",
          hint: HINT,
          explanation: "Isso aí! Concluído até o fim do ano → will have sold.",
          correction: "Quase! Concluído até o fim do ano → **will have sold**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Will you have ",
          after: " (read) the book by Monday?",
          answer: "read",
          hint: HINT,
          explanation: "Isso! will have + read.",
          correction: "A resposta é **read**. will have + read.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They won't have arrived yet.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm188S9.mp3"),
          options: [
            "They will have arrived already.",
            "They won't have arrived yet.",
            "They won't arrive yet.",
          ],
          correctAnswer: "They won't have arrived yet.",
          hint: "Escute won't have arrived e yet / already.",
          explanation: "Ótimo ouvido! “They won't have arrived yet.”",
          correction: "A frase é **They won't have arrived yet.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "In June, we ",
          after: " married for 20 years.",
          options: ["will have been", "are being", "were"],
          correctAnswer: "will have been",
          hint: HINT,
          explanation: "Isso aí! Até junho, 20 anos → will have been. Lição completa! 🎉",
          correction: "Quase! Até junho, 20 anos → **will have been**.",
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

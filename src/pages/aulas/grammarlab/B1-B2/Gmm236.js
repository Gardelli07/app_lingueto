import createLessonScreen from "../../LessonScreen";

// SET 18 (B1-B2), aula 4 (Questions): What would you have done if…?
// Set 18 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pergunta**: What would you have done if + had + particípio? Resposta: I would have / I'd have + particípio.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What ",
          after: " you have done if you'd lost your passport?",
          options: ["will", "would", "had"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! Pergunta → What would you have done…?",
          correction: "Quase! Pergunta → What **would** you have done…?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Would you have come if I ",
          after: " you?",
          options: ["had invited", "invited", "would invite"],
          correctAnswer: "had invited",
          hint: HINT,
          explanation: "Isso aí! Parte do if → had invited.",
          correction: "Quase! Parte do if → **had invited**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "What would you have ",
          after: " (do) if the bank had closed?",
          answer: "done",
          hint: HINT,
          explanation: "Isso! would have + done.",
          correction: "A resposta é **done**. would have + done.",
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
            ["What would you have done", "if you'd missed the flight?"],
            ["Would you have stayed", "if they had asked you?"],
            ["Where would you have gone", "if you'd had more money?"],
            ["Who would you have called", "if your phone had worked?"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Perguntas.",
          correction: "Esse par não combina. What would you have done = if you'd missed the flight? · Would you have stayed = if they had asked you? · Where would you have gone = if you'd had more money? · Who would you have called = if your phone had worked?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "What would you have done if you had lost it?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm236S5.mp3"),
          options: [
            "What would you do if you lost it?",
            "What would you have done if you had lost it?",
            "What would you have done if you had found it?",
          ],
          correctAnswer: "What would you have done if you had lost it?",
          hint: "Escute os tempos e lost / found.",
          explanation: "Ótimo ouvido! “What would you have done if you had lost it?”",
          correction: "A frase é **What would you have done if you had lost it?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você teria aceitado o emprego?",
          answer: ["Would", "you", "have", "accepted", "the", "job"],
          bank: ["Would", "you", "have", "accepted", "the", "job", "Will", "had"],
          hint: HINT,
          explanation: "Perfeito! “Would you have accepted the job?” Would you have + particípio?",
          correction: "O certo é **Would you have accepted the job?** Would you have + particípio?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Where would you have stayed if the hotel ",
          after: " full?",
          options: ["had been", "was", "would be"],
          correctAnswer: "had been",
          hint: HINT,
          explanation: "Isso aí! Parte do if → had been.",
          correction: "Quase! Parte do if → **had been**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Would she have ",
          after: " (pass) if she had studied more?",
          answer: "passed",
          hint: HINT,
          explanation: "Isso! have + passed.",
          correction: "A resposta é **passed**. have + passed.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Would you have told me if you had known?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm236S9.mp3"),
          options: [
            "Would you have told her if you had known?",
            "Will you tell me if you know?",
            "Would you have told me if you had known?",
          ],
          correctAnswer: "Would you have told me if you had known?",
          hint: "Escute me / her e os tempos.",
          explanation: "Ótimo ouvido! “Would you have told me if you had known?”",
          correction: "A frase é **Would you have told me if you had known?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How ",
          after: " you have felt if that had happened to you?",
          options: ["did", "would", "will"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! Pergunta → would. Lição completa! 🎉",
          correction: "Quase! Pergunta → **would**.",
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

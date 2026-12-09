import createLessonScreen from "../../LessonScreen";

// SET 18 (B1-B2), aula 6 (Review: all conditionals): zero, first, second, third.
// Set 18 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Zero**: if + presente, presente (fatos) · First: if + presente, will (real) · Second: if + passado, would (imaginário agora) · Third: if + had + part., would have + part. (passado imaginário).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you heat butter, it ",
          after: ". (fato)",
          options: ["will melt", "would melt", "melts"],
          correctAnswer: "melts",
          hint: HINT,
          explanation: "Isso aí! Zero → melts.",
          correction: "Quase! Zero → **melts**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If it rains tomorrow, we ",
          after: " at home. (real)",
          options: ["'ll stay", "would stay", "stayed"],
          correctAnswer: "'ll stay",
          hint: HINT,
          explanation: "Isso aí! First → 'll stay.",
          correction: "Quase! First → **'ll stay**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " a million dollars, I'd buy an island. (imaginário)",
          options: ["have", "had had", "had"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Second → had.",
          correction: "Quase! Second → **had**.",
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
            ["Zero", "If you heat ice, it melts."],
            ["First", "If it rains, I'll stay home."],
            ["Second", "If I were rich, I'd travel."],
            ["Third", "If I had known, I'd have come."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a conditional, then its example.",
          hint: HINT,
          explanation: "Mandou bem! Os quatro condicionais.",
          correction: "Esse par não combina. Zero = If you heat ice, it melts. · First = If it rains, I'll stay home. · Second = If I were rich, I'd travel. · Third = If I had known, I'd have come..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had seen you, I would have said hello.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm238S5.mp3"),
          options: [
            "If I see you, I'll say hello.",
            "If I had seen you, I would have said hello.",
            "If I saw you, I would say hello.",
          ],
          correctAnswer: "If I had seen you, I would have said hello.",
          hint: "Escute qual condicional é.",
          explanation: "Ótimo ouvido! “If I had seen you, I would have said hello.”",
          correction: "A frase é **If I had seen you, I would have said hello.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " (know) her number, I would call her now. (imaginário agora)",
          answer: "knew",
          hint: HINT,
          explanation: "Isso! Second → knew.",
          correction: "A resposta é **knew**. Second → knew.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se você tivesse me contado, eu teria ido.",
          answer: ["If", "you", "had", "told", "me,", "I", "would", "have", "gone"],
          bank: [
            "If",
            "you",
            "had",
            "told",
            "me,",
            "I",
            "would",
            "have",
            "gone",
            "will",
            "went",
          ],
          hint: HINT,
          explanation: "Perfeito! “If you had told me, I would have gone.” Third conditional.",
          correction: "O certo é **If you had told me, I would have gone.** Third conditional.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If she ",
          after: " harder last year, she would have passed. (passado)",
          options: ["had studied", "studied", "studies"],
          correctAnswer: "had studied",
          hint: HINT,
          explanation: "Isso aí! Third → had studied.",
          correction: "Quase! Third → **had studied**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If you don't sleep, you feel tired.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm238S9.mp3"),
          options: [
            "If you don't sleep, you feel tired.",
            "If you don't sleep, you'll feel tired.",
            "If you didn't sleep, you'd feel tired.",
          ],
          correctAnswer: "If you don't sleep, you feel tired.",
          hint: "Escute: fato (zero) × futuro × imaginário.",
          explanation: "Ótimo ouvido! “If you don't sleep, you feel tired.”",
          correction: "A frase é **If you don't sleep, you feel tired.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you see Ana tomorrow, ",
          after: " (will) you give her this?",
          answer: "will",
          instruction: "Type the auxiliary verb.",
          hint: HINT,
          explanation: "Isso! First → will. Set 18 completo! 🎉",
          correction: "A resposta é **will**. First → will.",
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

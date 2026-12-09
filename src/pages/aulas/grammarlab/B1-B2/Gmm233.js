import createLessonScreen from "../../LessonScreen";

// SET 18 (B1-B2), aula 1 (Form): if + past perfect, would have + particípio.
// Set 18 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Third conditional**: if + had + particípio, would have + particípio — passado imaginário (não aconteceu): If I had known, I would have come. 'd pode ser had ou would.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " known, I would have come.",
          options: ["had", "have", "would have"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Parte do if → had known.",
          correction: "Quase! Parte do if → **had** known.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If she had asked me, I ",
          after: " helped her.",
          options: ["would", "would have", "will have"],
          correctAnswer: "would have",
          hint: HINT,
          explanation: "Isso aí! Resultado → would have helped.",
          correction: "Quase! Resultado → **would have** helped.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If we had left earlier, we ",
          after: " (arrive) on time.",
          answer: "would have arrived",
          instruction: "Type all three words.",
          hint: HINT,
          explanation: "Isso! would have arrived.",
          correction: "A resposta é **would have arrived**. would have arrived.",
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
            ["If I had known,", "I would have called you."],
            ["If he had studied,", "he would have passed."],
            ["If it hadn't rained,", "we would have played."],
            ["If you had told me,", "I would have helped."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Third conditional.",
          correction: "Esse par não combina. If I had known, = I would have called you. · If he had studied, = he would have passed. · If it hadn't rained, = we would have played. · If you had told me, = I would have helped..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had known, I would have come.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm233S5.mp3"),
          options: [
            "If I had known, I would have come.",
            "If I knew, I would come.",
            "If I had known, I would have gone.",
          ],
          correctAnswer: "If I had known, I would have come.",
          hint: "Escute had known / knew e come / gone.",
          explanation: "Ótimo ouvido! “If I had known, I would have come.”",
          correction: "A frase é **If I had known, I would have come.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu tivesse visto você, eu teria dito oi.",
          answer: [
            "If",
            "I",
            "had",
            "seen",
            "you,",
            "I",
            "would",
            "have",
            "said",
            "hi",
          ],
          bank: [
            "If",
            "I",
            "had",
            "seen",
            "you,",
            "I",
            "would",
            "have",
            "said",
            "hi",
            "saw",
            "will",
          ],
          hint: HINT,
          explanation: "Perfeito! “If I had seen you, I would have said hi.” if + had + part., would have + part.",
          correction: "O certo é **If I had seen you, I would have said hi.** if + had + part., would have + part.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If they ",
          after: " the map, they wouldn't have got lost.",
          options: ["checked", "have checked", "had checked"],
          correctAnswer: "had checked",
          hint: HINT,
          explanation: "Isso aí! Parte do if → had checked.",
          correction: "Quase! Parte do if → **had checked**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you had called, I would have ",
          after: " (answer).",
          answer: "answered",
          hint: HINT,
          explanation: "Isso! would have + answered.",
          correction: "A resposta é **answered**. would have + answered.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We would have won if we had played better.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm233S9.mp3"),
          options: [
            "We would win if we played better.",
            "We would have won if we had played better.",
            "We would have won if we had trained better.",
          ],
          correctAnswer: "We would have won if we had played better.",
          hint: "Escute os tempos e played / trained.",
          explanation: "Ótimo ouvido! “We would have won if we had played better.”",
          correction: "A frase é **We would have won if we had played better.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She would have bought the dress if it ",
          after: " cheaper.",
          options: ["was", "has been", "had been"],
          correctAnswer: "had been",
          hint: HINT,
          explanation: "Isso aí! Parte do if → had been. Lição completa! 🎉",
          correction: "Quase! Parte do if → **had been**.",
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

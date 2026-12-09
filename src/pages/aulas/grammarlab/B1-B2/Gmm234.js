import createLessonScreen from "../../LessonScreen";

// SET 18 (B1-B2), aula 2 (Regrets): arrependimentos sobre o passado.
// Set 18 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Arrependimento**: o que aconteceu × o que teria acontecido. If I hadn't overslept, I wouldn't have missed the flight. (Mas eu perdi a hora e perdi o voo.)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I hadn't overslept, I ",
          after: " the flight.",
          options: ["wouldn't have missed", "wouldn't miss", "didn't miss"],
          correctAnswer: "wouldn't have missed",
          hint: HINT,
          explanation: "Isso aí! Passado imaginário → wouldn't have missed.",
          correction: "Quase! Passado imaginário → **wouldn't have missed**.",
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
          after: " to you, I wouldn't have made that mistake.",
          options: ["listened", "had listened", "would listen"],
          correctAnswer: "had listened",
          hint: HINT,
          explanation: "Isso aí! Parte do if → had listened.",
          correction: "Quase! Parte do if → **had listened**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I had saved money, I would have ",
          after: " (buy) the car.",
          answer: "bought",
          hint: HINT,
          explanation: "Isso! would have + bought.",
          correction: "A resposta é **bought**. would have + bought.",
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
            [
              "I overslept.",
              "If I hadn't overslept, I'd have caught the bus.",
            ],
            ["I didn't study.", "If I'd studied, I'd have passed."],
            [
              "I forgot my umbrella.",
              "If I'd taken it, I wouldn't have got wet.",
            ],
            [
              "I ate too much.",
              "If I hadn't eaten so much, I wouldn't have felt sick.",
            ],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a fact, then the regret.",
          hint: HINT,
          explanation: "Mandou bem! Arrependimentos.",
          correction: "Esse par não combina. I overslept. = If I hadn't overslept, I'd have caught the bus. · I didn't study. = If I'd studied, I'd have passed. · I forgot my umbrella. = If I'd taken it, I wouldn't have got wet. · I ate too much. = If I hadn't eaten so much, I wouldn't have felt sick..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had taken the job, I would have moved to Miami.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm234S5.mp3"),
          options: [
            "If I had taken the job, I would have moved to Orlando.",
            "If I had taken the job, I would have moved to Miami.",
            "If I took the job, I would move to Miami.",
          ],
          correctAnswer: "If I had taken the job, I would have moved to Miami.",
          hint: "Escute Miami / Orlando e os tempos.",
          explanation: "Ótimo ouvido! “If I had taken the job, I would have moved to Miami.”",
          correction: "A frase é **If I had taken the job, I would have moved to Miami.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu tivesse estudado, eu teria passado.",
          answer: ["If", "I", "had", "studied,", "I", "would", "have", "passed"],
          bank: [
            "If",
            "I",
            "had",
            "studied,",
            "I",
            "would",
            "have",
            "passed",
            "study",
            "will",
          ],
          hint: HINT,
          explanation: "Perfeito! “If I had studied, I would have passed.” Arrependimento → third conditional.",
          correction: "O certo é **If I had studied, I would have passed.** Arrependimento → third conditional.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If we had booked earlier, the tickets ",
          after: " cheaper.",
          options: ["would be", "were", "would have been"],
          correctAnswer: "would have been",
          hint: HINT,
          explanation: "Isso aí! Resultado → would have been.",
          correction: "Quase! Resultado → **would have been**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If she ",
          after: " (be) more careful, she wouldn't have broken it.",
          answer: "had been",
          instruction: "Type both words.",
          hint: HINT,
          explanation: "Isso! had been.",
          correction: "A resposta é **had been**. had been.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had known it was your birthday, I would have bought you a cake.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm234S9.mp3"),
          options: [
            "If I had known it was your birthday, I would have bought you a cake.",
            "If I had known it was your birthday, I would have bought you a present.",
            "If I knew it was your birthday, I would buy you a cake.",
          ],
          correctAnswer: "If I had known it was your birthday, I would have bought you a cake.",
          hint: "Escute cake / present e os tempos.",
          explanation: "Ótimo ouvido! “If I had known it was your birthday, I would have bought you a cake.”",
          correction: "A frase é **If I had known it was your birthday, I would have bought you a cake.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " the bus if I had run faster.",
          options: ["would catch", "caught", "would have caught"],
          correctAnswer: "would have caught",
          hint: HINT,
          explanation: "Isso aí! Resultado → would have caught. Lição completa! 🎉",
          correction: "Quase! Resultado → **would have caught**.",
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

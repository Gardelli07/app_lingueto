import createLessonScreen from "../../LessonScreen";

// SET 17 (B1-B2), aula 5 (First or second?): real × imaginário.
// Set 17 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**First (real, possível)**: If I see him, I'll tell him. Second (imaginário, improvável): If I saw him, I'd tell him.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If it rains tomorrow, we ",
          after: " inside. (possível)",
          options: ["would stay", "stayed", "'ll stay"],
          correctAnswer: "'ll stay",
          hint: HINT,
          explanation: "Isso aí! Real → 'll stay.",
          correction: "Quase! Real → **'ll stay**.",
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
          after: " a bird, I'd fly to Brazil. (impossível)",
          options: ["am", "were", "will be"],
          correctAnswer: "were",
          hint: HINT,
          explanation: "Isso aí! Imaginário → were.",
          correction: "Quase! Imaginário → **were**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I see him, I ",
          after: " him. (possível)",
          options: ["'d tell", "told", "'ll tell"],
          correctAnswer: "'ll tell",
          hint: HINT,
          explanation: "Isso aí! Real → 'll tell.",
          correction: "Quase! Real → **'ll tell**.",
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
            ["If I see him,", "I'll tell him. (real)"],
            ["If I saw him,", "I'd tell him. (imaginário)"],
            ["If I have time,", "I'll call you. (real)"],
            ["If I had time,", "I'd call you. (imaginário)"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! First × second.",
          correction: "Esse par não combina. If I see him, = I'll tell him. (real) · If I saw him, = I'd tell him. (imaginário) · If I have time, = I'll call you. (real) · If I had time, = I'd call you. (imaginário).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had a car, I'd drive you home.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm230S5.mp3"),
          options: [
            "If I had a car, I'd drive you home.",
            "If I have a car, I'll drive you home.",
            "If I had a car, I'd drive you to work.",
          ],
          correctAnswer: "If I had a car, I'd drive you home.",
          hint: "Escute had / have e o final.",
          explanation: "Ótimo ouvido! “If I had a car, I'd drive you home.”",
          correction: "A frase é **If I had a car, I'd drive you home.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you ",
          after: " (finish) early today, we'll go to the cinema. (possível)",
          answer: "finish",
          hint: HINT,
          explanation: "Isso! Real → if + finish.",
          correction: "A resposta é **finish**. Real → if + finish.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu fosse mais alto, eu jogaria basquete.",
          answer: ["If", "I", "were", "taller,", "I'd", "play", "basketball"],
          bank: [
            "If",
            "I",
            "were",
            "taller,",
            "I'd",
            "play",
            "basketball",
            "am",
            "I'll",
          ],
          hint: HINT,
          explanation: "Perfeito! “If I were taller, I'd play basketball.” Imaginário → were / I'd.",
          correction: "O certo é **If I were taller, I'd play basketball.** Imaginário → were / I'd.",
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
          after: " the bus, she'll be late. (possível)",
          options: ["missed", "misses", "would miss"],
          correctAnswer: "misses",
          hint: HINT,
          explanation: "Isso aí! Real → misses.",
          correction: "Quase! Real → **misses**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If you need help, I'll be here.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm230S9.mp3"),
          options: [
            "If you needed help, I'd be here.",
            "If you need help, I'll be here.",
            "If you need help, I'll be there.",
          ],
          correctAnswer: "If you need help, I'll be here.",
          hint: "Escute need/I'll × needed/I'd e here / there.",
          explanation: "Ótimo ouvido! “If you need help, I'll be here.”",
          correction: "A frase é **If you need help, I'll be here.** Use o botão 0.5× para ouvir de novo.",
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
          after: " (live) on the moon, I'd be very lonely. (imaginário)",
          answer: "lived",
          hint: HINT,
          explanation: "Isso! Imaginário → lived. Lição completa! 🎉",
          correction: "A resposta é **lived**. Imaginário → lived.",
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

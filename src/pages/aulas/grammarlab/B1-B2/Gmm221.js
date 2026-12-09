import createLessonScreen from "../../LessonScreen";

// SET 16 (B1-B2), aula 3 (Negatives & questions): won't · What will you do if…?
// Set 16 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Negativa**: won't (= will not) ou if + don't/doesn't. Pergunta: What will you do if…?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you don't study, you ",
          after: " pass.",
          options: ["don't", "didn't", "won't"],
          correctAnswer: "won't",
          hint: HINT,
          explanation: "Isso aí! Futuro negativo → won't.",
          correction: "Quase! Futuro negativo → **won't**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What will you do if you ",
          after: " the job?",
          options: ["won't get", "don't get", "didn't get"],
          correctAnswer: "don't get",
          hint: HINT,
          explanation: "Isso aí! Depois do if → don't get.",
          correction: "Quase! Depois do if → **don't get**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If it ",
          after: " (not / rain), we will play football.",
          answer: "does not rain",
          instruction: "Type it without contractions.",
          hint: HINT,
          explanation: "Isso! does not rain.",
          correction: "A resposta é **does not rain**. does not rain.",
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
            ["What will you do", "if you miss the flight?"],
            ["Will you call me", "if you need help?"],
            ["If you don't hurry,", "you'll be late."],
            ["If she doesn't come,", "I won't go either."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Negativas e perguntas.",
          correction: "Esse par não combina. What will you do = if you miss the flight? · Will you call me = if you need help? · If you don't hurry, = you'll be late. · If she doesn't come, = I won't go either..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "What will you do if you don't pass?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm221S5.mp3"),
          options: [
            "What will you do if you don't pass?",
            "What would you do if you didn't pass?",
            "What will you do if you don't go?",
          ],
          correctAnswer: "What will you do if you don't pass?",
          hint: "Escute will / would e pass / go.",
          explanation: "Ótimo ouvido! “What will you do if you don't pass?”",
          correction: "A frase é **What will you do if you don't pass?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se ele não ligar, eu não vou esperar.",
          answer: ["If", "he", "doesn't", "call,", "I", "won't", "wait"],
          bank: [
            "If",
            "he",
            "doesn't",
            "call,",
            "I",
            "won't",
            "wait",
            "will",
            "don't",
          ],
          hint: HINT,
          explanation: "Perfeito! “If he doesn't call, I won't wait.” if + doesn't, won't.",
          correction: "O certo é **If he doesn't call, I won't wait.** if + doesn't, won't.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " you tell her if you see her?",
          options: ["Do", "Will", "Are"],
          correctAnswer: "Will",
          hint: HINT,
          explanation: "Isso aí! Pergunta no futuro → Will you…?",
          correction: "Quase! Pergunta no futuro → **Will** you…?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you eat all that, you will ",
          after: " (not) be hungry later.",
          answer: "not",
          hint: HINT,
          explanation: "Isso! will not.",
          correction: "A resposta é **not**. will not.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If we don't leave now, we won't get there in time.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm221S9.mp3"),
          options: [
            "If we leave now, we'll get there in time.",
            "If we don't leave now, we won't get there by nine.",
            "If we don't leave now, we won't get there in time.",
          ],
          correctAnswer: "If we don't leave now, we won't get there in time.",
          hint: "Escute as negativas e o final.",
          explanation: "Ótimo ouvido! “If we don't leave now, we won't get there in time.”",
          correction: "A frase é **If we don't leave now, we won't get there in time.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Where will you stay if the hotel ",
          after: " full?",
          options: ["is", "will be", "was"],
          correctAnswer: "is",
          hint: HINT,
          explanation: "Isso aí! Depois do if → is. Lição completa! 🎉",
          correction: "Quase! Depois do if → **is**.",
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

import createLessonScreen from "../../LessonScreen";

// SET 16 (B1-B2), aula 6 (Imperatives & modals): If you see her, tell her! · you can….
// Set 16 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Na outra parte da frase pode vir imperativo (If you see her, tell her!) ou can / should / might (If you're tired, you can go home).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you see Maria, ",
          after: " her I said hello.",
          options: ["tell", "you tell", "will tell"],
          correctAnswer: "tell",
          hint: HINT,
          explanation: "Isso aí! Imperativo → tell.",
          correction: "Quase! Imperativo → **tell**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you're tired, you ",
          after: " go home.",
          options: ["will can", "cans", "can"],
          correctAnswer: "can",
          hint: HINT,
          explanation: "Isso aí! Permissão → can go.",
          correction: "Quase! Permissão → **can** go.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you feel sick, ",
          after: " (call) a doctor. (imperativo)",
          answer: "call",
          hint: HINT,
          explanation: "Isso! Imperativo → call.",
          correction: "A resposta é **call**. Imperativo → call.",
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
            ["If you need help,", "ask me."],
            ["If you're hungry,", "you can eat this."],
            ["If it rains,", "we might stay in."],
            ["If you're cold,", "close the window."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Imperativos e modais.",
          correction: "Esse par não combina. If you need help, = ask me. · If you're hungry, = you can eat this. · If it rains, = we might stay in. · If you're cold, = close the window..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If you have any questions, just ask.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm224S5.mp3"),
          options: [
            "If you have any questions, just ask.",
            "If you have any questions, you can ask.",
            "If you have any problems, just ask.",
          ],
          correctAnswer: "If you have any questions, just ask.",
          hint: "Escute just ask / you can ask e questions / problems.",
          explanation: "Ótimo ouvido! “If you have any questions, just ask.”",
          correction: "A frase é **If you have any questions, just ask.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se você estiver com frio, pode usar meu casaco.",
          answer: ["If", "you're", "cold,", "you", "can", "use", "my", "coat"],
          bank: [
            "If",
            "you're",
            "cold,",
            "you",
            "can",
            "use",
            "my",
            "coat",
            "will",
          ],
          hint: HINT,
          explanation: "Perfeito! “If you're cold, you can use my coat.” if…, you can…",
          correction: "O certo é **If you're cold, you can use my coat.** if…, you can…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you want to lose weight, you ",
          after: " eat less sugar.",
          options: ["will should", "should", "shoulds"],
          correctAnswer: "should",
          hint: HINT,
          explanation: "Isso aí! Conselho → should.",
          correction: "Quase! Conselho → **should**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If the traffic is bad, we ",
          after: " (might) be late.",
          answer: "might",
          instruction: "Type the modal verb.",
          hint: HINT,
          explanation: "Isso! Talvez → might.",
          correction: "A resposta é **might**. Talvez → might.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If you go to Orlando, don't miss the parks.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm224S9.mp3"),
          options: [
            "If you go to Orlando, you can't miss the parks.",
            "If you go to Miami, don't miss the beach.",
            "If you go to Orlando, don't miss the parks.",
          ],
          correctAnswer: "If you go to Orlando, don't miss the parks.",
          hint: "Escute o imperativo e o lugar.",
          explanation: "Ótimo ouvido! “If you go to Orlando, don't miss the parks.”",
          correction: "A frase é **If you go to Orlando, don't miss the parks.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you don't understand, ",
          after: " me.",
          options: ["will ask", "ask", "asked"],
          correctAnswer: "ask",
          hint: HINT,
          explanation: "Isso aí! Imperativo → ask. Lição completa! 🎉",
          correction: "Quase! Imperativo → **ask**.",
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

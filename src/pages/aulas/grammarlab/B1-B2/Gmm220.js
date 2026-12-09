import createLessonScreen from "../../LessonScreen";

// SET 16 (B1-B2), aula 2 (First conditional): possibilidade real: if + presente, will.
// Set 16 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**First conditional**: if + presente, will + verbo — possibilidade real no futuro: If it rains, we'll stay home. Depois do if NÃO use will.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If it rains tomorrow, we ",
          after: " at home.",
          options: ["'ll stay", "stay", "stayed"],
          correctAnswer: "'ll stay",
          hint: HINT,
          explanation: "Isso aí! Futuro → 'll stay.",
          correction: "Quase! Futuro → **'ll stay**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you ",
          after: " now, you'll catch the bus.",
          options: ["will leave", "left", "leave"],
          correctAnswer: "leave",
          hint: HINT,
          explanation: "Isso aí! Depois do if → presente: leave.",
          correction: "Quase! Depois do if → presente: **leave**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If she studies, she ",
          after: " (pass) the exam.",
          answer: "will pass",
          instruction: "Type the missing word. Use will.",
          hint: HINT,
          explanation: "Isso! will pass.",
          correction: "A resposta é **will pass**. will pass.",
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
            ["If I see Tom,", "I'll give him your message."],
            ["If you hurry,", "you'll be on time."],
            ["If it's sunny,", "we'll go to the beach."],
            ["If they win,", "they'll be champions."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! First conditional.",
          correction: "Esse par não combina. If I see Tom, = I'll give him your message. · If you hurry, = you'll be on time. · If it's sunny, = we'll go to the beach. · If they win, = they'll be champions..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If you call me, I'll come and get you.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm220S5.mp3"),
          options: [
            "If you call me, I come and get you.",
            "If you call me, I'll come and get you.",
            "If you text me, I'll come and get you.",
          ],
          correctAnswer: "If you call me, I'll come and get you.",
          hint: "Escute I'll come / I come e call / text.",
          explanation: "Ótimo ouvido! “If you call me, I'll come and get you.”",
          correction: "A frase é **If you call me, I'll come and get you.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu tiver tempo, eu vou te ajudar.",
          answer: ["If", "I", "have", "time,", "I'll", "help", "you"],
          bank: ["If", "I", "have", "time,", "I'll", "help", "you", "will", "had"],
          hint: HINT,
          explanation: "Perfeito! “If I have time, I'll help you.” if + presente, will.",
          correction: "O certo é **If I have time, I'll help you.** if + presente, will.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If he ",
          after: " the job, he'll move to Miami.",
          options: ["gets", "will get", "got"],
          correctAnswer: "gets",
          hint: HINT,
          explanation: "Isso aí! Depois do if → gets.",
          correction: "Quase! Depois do if → **gets**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We will be late if we ",
          after: " (not / hurry).",
          answer: "do not hurry",
          instruction: "Type it without contractions.",
          hint: HINT,
          explanation: "Isso! if + do not hurry.",
          correction: "A resposta é **do not hurry**. if + do not hurry.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If the weather is nice, we'll have a barbecue.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm220S9.mp3"),
          options: [
            "If the weather is nice, we'll have a picnic.",
            "If the weather was nice, we'd have a barbecue.",
            "If the weather is nice, we'll have a barbecue.",
          ],
          correctAnswer: "If the weather is nice, we'll have a barbecue.",
          hint: "Escute barbecue / picnic e o tempo verbal.",
          explanation: "Ótimo ouvido! “If the weather is nice, we'll have a barbecue.”",
          correction: "A frase é **If the weather is nice, we'll have a barbecue.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll buy you a coffee if you ",
          after: " me with this.",
          options: ["help", "will help", "helped"],
          correctAnswer: "help",
          hint: HINT,
          explanation: "Isso aí! Depois do if → help. Lição completa! 🎉",
          correction: "Quase! Depois do if → **help**.",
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

import createLessonScreen from "../../LessonScreen";

// Question tags & indirect questions (B1-B2), aula 1 (Question tags: positive → negative): isn't it? · don't you?
// Set 33 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Question tag = 'né?'. Frase afirmativa → tag negativa com o mesmo auxiliar: It's cold, isn't it? You like it, don't you? She went, didn't she?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's cold today, ",
          after: "?",
          options: ["isn't it", "is it", "doesn't it"],
          correctAnswer: "isn't it",
          hint: HINT,
          explanation: "Isso aí! is → isn't it?",
          correction: "Quase! is → **isn't it**?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You like Cuban food, ",
          after: "?",
          options: ["do you", "don't you", "aren't you"],
          correctAnswer: "don't you",
          hint: HINT,
          explanation: "Isso aí! like → don't you?",
          correction: "Quase! like → **don't you**?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She went to Miami, didn't ",
          after: "? (pronome)",
          answer: "she",
          hint: HINT,
          explanation: "Isso! went → didn't she?",
          correction: "A resposta é **she**. went → didn't she?",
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
            ["It's hot,", "isn't it?"],
            ["You speak English,", "don't you?"],
            ["They were late,", "weren't they?"],
            ["He can drive,", "can't he?"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its question tag.",
          hint: HINT,
          explanation: "Mandou bem! Tags negativas.",
          correction: "Esse par não combina. It's hot, = isn't it? · You speak English, = don't you? · They were late, = weren't they? · He can drive, = can't he?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You've been to Orlando, haven't you?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm334S5.mp3"),
          options: [
            "You've been to Orlando, haven't you?",
            "You've been to Orlando, have you?",
            "You've been to Tampa, haven't you?",
          ],
          correctAnswer: "You've been to Orlando, haven't you?",
          hint: "Escute haven't / have e Orlando / Tampa.",
          explanation: "Ótimo ouvido! “You've been to Orlando, haven't you?”",
          correction: "A frase é **You've been to Orlando, haven't you?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela é brasileira, não é?",
          answer: ["She's", "Brazilian,", "isn't", "she"],
          bank: ["She's", "Brazilian,", "isn't", "she", "is", "doesn't"],
          hint: HINT,
          explanation: "Perfeito! “She's Brazilian, isn't she?” is → isn't she?",
          correction: "O certo é **She's Brazilian, isn't she?** is → isn't she?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "They will come, ",
          after: "?",
          options: ["will they", "don't they", "won't they"],
          correctAnswer: "won't they",
          hint: HINT,
          explanation: "Isso aí! will → won't they?",
          correction: "Quase! will → **won't they**?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You can swim, can't ",
          after: "? (pronome)",
          answer: "you",
          hint: HINT,
          explanation: "Isso! can → can't you?",
          correction: "A resposta é **you**. can → can't you?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It was a great party, wasn't it?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm334S9.mp3"),
          options: [
            "It was a great party, isn't it?",
            "It was a great party, wasn't it?",
            "It was a great trip, wasn't it?",
          ],
          correctAnswer: "It was a great party, wasn't it?",
          hint: "Escute wasn't / isn't e party / trip.",
          explanation: "Ótimo ouvido! “It was a great party, wasn't it?”",
          correction: "A frase é **It was a great party, wasn't it?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He works at Disney, ",
          after: "?",
          options: ["doesn't he", "isn't he", "didn't he"],
          correctAnswer: "doesn't he",
          hint: HINT,
          explanation: "Isso aí! works → doesn't he? Lição completa! 🎉",
          correction: "Quase! works → **doesn't he**?",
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

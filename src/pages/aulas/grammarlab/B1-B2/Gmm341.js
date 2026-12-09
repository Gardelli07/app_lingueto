import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 1 (Present tenses): Sets 1, 6, 7.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Present simple**: rotina e fatos (I work every day). Present continuous: agora / temporário (I'm working now). Verbos de estado (know, like, want) não vão no contínuo.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I usually ",
          after: " to work by bus.",
          options: ["am going", "goes", "go"],
          correctAnswer: "go",
          hint: HINT,
          explanation: "Isso aí! Rotina → go.",
          correction: "Quase! Rotina → **go**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Shh! The baby ",
          after: ".",
          options: ["sleeps", "is sleeping", "sleep"],
          correctAnswer: "is sleeping",
          hint: HINT,
          explanation: "Isso aí! Agora → is sleeping.",
          correction: "Quase! Agora → **is sleeping**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She ",
          after: " (not / like) spicy food.",
          answer: "does not like",
          instruction: "Type it without contractions.",
          hint: HINT,
          explanation: "Isso! does not like.",
          correction: "A resposta é **does not like**. does not like.",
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
            ["I work here.", "rotina / fato"],
            ["I'm working now.", "agora"],
            ["I'm staying with friends this week.", "temporário"],
            ["I know the answer.", "verbo de estado"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its use.",
          hint: HINT,
          explanation: "Mandou bem! Presentes.",
          correction: "Esse par não combina. I work here. = rotina / fato · I'm working now. = agora · I'm staying with friends this week. = temporário · I know the answer. = verbo de estado.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We're staying at a hotel near the beach this week.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm341S5.mp3"),
          options: [
            "We stay at a hotel near the beach every week.",
            "We're staying at a hotel near the park this week.",
            "We're staying at a hotel near the beach this week.",
          ],
          correctAnswer: "We're staying at a hotel near the beach this week.",
          hint: "Escute o tempo e beach / park.",
          explanation: "Ótimo ouvido! “We're staying at a hotel near the beach this week.”",
          correction: "A frase é **We're staying at a hotel near the beach this week.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O que você está fazendo agora?",
          answer: ["What", "are", "you", "doing", "now"],
          bank: ["What", "are", "you", "doing", "now", "do", "does"],
          hint: HINT,
          explanation: "Perfeito! “What are you doing now?” Agora → present continuous.",
          correction: "O certo é **What are you doing now?** Agora → present continuous.",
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
          after: " what you mean.",
          options: ["understand", "am understanding", "understands"],
          correctAnswer: "understand",
          hint: HINT,
          explanation: "Isso aí! Verbo de estado → understand.",
          correction: "Quase! Verbo de estado → **understand**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "How often ",
          after: " you go to the gym?",
          answer: "do",
          hint: HINT,
          explanation: "Isso! Rotina → do.",
          correction: "A resposta é **do**. Rotina → do.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He doesn't usually work on weekends.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm341S9.mp3"),
          options: [
            "He isn't working this weekend.",
            "He doesn't usually work on Mondays.",
            "He doesn't usually work on weekends.",
          ],
          correctAnswer: "He doesn't usually work on weekends.",
          hint: "Escute o tempo e weekends / Mondays.",
          explanation: "Ótimo ouvido! “He doesn't usually work on weekends.”",
          correction: "A frase é **He doesn't usually work on weekends.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Look! It ",
          after: " outside.",
          options: ["snows", "is snowing", "snow"],
          correctAnswer: "is snowing",
          hint: HINT,
          explanation: "Isso aí! Agora → is snowing. Lição completa! 🎉",
          correction: "Quase! Agora → **is snowing**.",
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

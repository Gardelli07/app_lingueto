import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 2 (Past tenses): Sets 2, 3, 8, 9.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Past simple**: ação terminada (I went). Past continuous: ação em andamento no passado (I was cooking when…). Past perfect: antes de outra ação passada (The film had started when we arrived). used to: hábito antigo.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " dinner when you called.",
          options: ["was cooking", "cooked", "had cooked"],
          correctAnswer: "was cooking",
          hint: HINT,
          explanation: "Isso aí! Em andamento → was cooking.",
          correction: "Quase! Em andamento → **was cooking**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When we arrived, the film ",
          after: " already started.",
          options: ["has", "had", "was"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Antes de outra ação passada → had.",
          correction: "Quase! Antes de outra ação passada → **had**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I ",
          after: " (use) to live in São Paulo. (passado)",
          answer: "used",
          hint: HINT,
          explanation: "Isso! used to.",
          correction: "A resposta é **used**. used to.",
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
            ["I went.", "ação terminada"],
            ["I was going.", "em andamento no passado"],
            ["I had gone.", "antes de outra ação passada"],
            ["I used to go.", "hábito antigo"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its use.",
          hint: HINT,
          explanation: "Mandou bem! Passados.",
          correction: "Esse par não combina. I went. = ação terminada · I was going. = em andamento no passado · I had gone. = antes de outra ação passada · I used to go. = hábito antigo.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "While I was walking on the beach, I found a shell.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm342S5.mp3"),
          options: [
            "While I walked on the beach, I was finding a shell.",
            "While I was walking on the beach, I found a ring.",
            "While I was walking on the beach, I found a shell.",
          ],
          correctAnswer: "While I was walking on the beach, I found a shell.",
          hint: "Escute os tempos e shell / ring.",
          explanation: "Ótimo ouvido! “While I was walking on the beach, I found a shell.”",
          correction: "A frase é **While I was walking on the beach, I found a shell.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela já tinha saído quando eu cheguei.",
          answer: ["She", "had", "already", "left", "when", "I", "arrived"],
          bank: [
            "She",
            "had",
            "already",
            "left",
            "when",
            "I",
            "arrived",
            "has",
            "arrive",
          ],
          hint: HINT,
          explanation: "Perfeito! “She had already left when I arrived.” past perfect + past simple.",
          correction: "O certo é **She had already left when I arrived.** past perfect + past simple.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We ",
          after: " to Disney last summer.",
          options: ["went", "have gone", "had went"],
          correctAnswer: "went",
          hint: HINT,
          explanation: "Isso aí! Tempo definido → went.",
          correction: "Quase! Tempo definido → **went**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "What were you ",
          after: " (do) at 8 last night?",
          answer: "doing",
          hint: HINT,
          explanation: "Isso! were you doing.",
          correction: "A resposta é **doing**. were you doing.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I didn't use to like coffee, but now I love it.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm342S9.mp3"),
          options: [
            "I didn't use to like tea, but now I love it.",
            "I didn't use to like coffee, but now I love it.",
            "I used to like coffee, but now I hate it.",
          ],
          correctAnswer: "I didn't use to like coffee, but now I love it.",
          hint: "Escute didn't use to / used to e coffee / tea.",
          explanation: "Ótimo ouvido! “I didn't use to like coffee, but now I love it.”",
          correction: "A frase é **I didn't use to like coffee, but now I love it.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Suddenly, the lights ",
          after: " out.",
          options: ["went", "were going", "had gone"],
          correctAnswer: "went",
          hint: HINT,
          explanation: "Isso aí! Ação curta → went. Lição completa! 🎉",
          correction: "Quase! Ação curta → **went**.",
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

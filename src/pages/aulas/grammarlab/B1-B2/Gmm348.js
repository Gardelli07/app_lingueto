import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 8 (Clauses, verb patterns & linking): Sets 24–27, 32.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Relativas**: who, which, that, where, whose (vírgulas = extra, sem that). Verbos: enjoy + -ing, want + to, make / let + verbo. Conectores: although, despite, however, so that.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The woman ",
          after: " lives next door is a nurse.",
          options: ["which", "who", "whose"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa → who.",
          correction: "Quase! Pessoa → **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I enjoy ",
          after: " on the beach.",
          options: ["to walk", "walking", "walk"],
          correctAnswer: "walking",
          hint: HINT,
          explanation: "Isso aí! enjoy + -ing.",
          correction: "Quase! enjoy + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "My parents let me ",
          after: " (go) to the party.",
          answer: "go",
          hint: HINT,
          explanation: "Isso! let + me + go.",
          correction: "A resposta é **go**. let + me + go.",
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
            ["who", "pessoas"],
            ["whose", "posse"],
            ["despite", "+ substantivo"],
            ["so that", "finalidade"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its use.",
          hint: HINT,
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. who = pessoas · whose = posse · despite = + substantivo · so that = finalidade.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Although it was raining, we had a great time.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm348S5.mp3"),
          options: [
            "Although it was raining, we had a great time.",
            "Despite it was raining, we had a great time.",
            "Although it was raining, we had a bad time.",
          ],
          correctAnswer: "Although it was raining, we had a great time.",
          hint: "Escute Although / Despite e great / bad.",
          explanation: "Ótimo ouvido! “Although it was raining, we had a great time.”",
          correction: "A frase é **Although it was raining, we had a great time.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Miami, que fica na Flórida, é linda.",
          answer: ["Miami,", "which", "is", "in", "Florida,", "is", "beautiful"],
          bank: [
            "Miami,",
            "which",
            "is",
            "in",
            "Florida,",
            "is",
            "beautiful",
            "that",
            "who",
          ],
          hint: HINT,
          explanation: "Perfeito! “Miami, which is in Florida, is beautiful.” Vírgulas + which.",
          correction: "O certo é **Miami, which is in Florida, is beautiful.** Vírgulas + which.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We decided ",
          after: " another night.",
          options: ["staying", "stay", "to stay"],
          correctAnswer: "to stay",
          hint: HINT,
          explanation: "Isso aí! decide + to.",
          correction: "Quase! decide + to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "",
          after: " the rain, the concert continued.",
          answer: "Despite",
          hint: HINT,
          explanation: "Isso! Despite + substantivo.",
          correction: "A resposta é **Despite**. Despite + substantivo.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My boss made me work on Saturday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm348S9.mp3"),
          options: [
            "My boss made me to work on Saturday.",
            "My boss let me work on Saturday.",
            "My boss made me work on Saturday.",
          ],
          correctAnswer: "My boss made me work on Saturday.",
          hint: "Escute made me work / made me to work / let.",
          explanation: "Ótimo ouvido! “My boss made me work on Saturday.”",
          correction: "A frase é **My boss made me work on Saturday.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That's the restaurant ",
          after: " we had our first date.",
          options: ["where", "which", "when"],
          correctAnswer: "where",
          hint: HINT,
          explanation: "Isso aí! Lugar → where. Lição completa! 🎉",
          correction: "Quase! Lugar → **where**.",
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

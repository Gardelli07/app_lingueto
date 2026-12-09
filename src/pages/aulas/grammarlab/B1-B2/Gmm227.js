import createLessonScreen from "../../LessonScreen";

// SET 17 (B1-B2), aula 2 (Imaginary situations): presente e futuro improváveis.
// Set 17 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Usamos o second conditional para coisas improváveis ou impossíveis agora: If I won the lottery, I'd buy a house. (mas provavelmente não vou ganhar)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I won the lottery, I ",
          after: " a house in Miami.",
          options: ["'ll buy", "'d buy", "bought"],
          correctAnswer: "'d buy",
          hint: HINT,
          explanation: "Isso aí! Imaginário → 'd buy.",
          correction: "Quase! Imaginário → **'d buy**.",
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
          after: " a superhero, I would fly.",
          options: ["were", "am", "will be"],
          correctAnswer: "were",
          hint: HINT,
          explanation: "Isso aí! Imaginário → were.",
          correction: "Quase! Imaginário → **were**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I could live anywhere, I ",
          after: " (live) in Hawaii.",
          answer: "would live",
          instruction: "Type the missing word. Use would.",
          hint: HINT,
          explanation: "Isso! would live.",
          correction: "A resposta é **would live**. would live.",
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
            ["If I won the lottery,", "I'd stop working."],
            ["If I could fly,", "I'd visit every country."],
            ["If I were a cat,", "I'd sleep all day."],
            ["If I met a famous actor,", "I'd ask for a selfie."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Situações imaginárias.",
          correction: "Esse par não combina. If I won the lottery, = I'd stop working. · If I could fly, = I'd visit every country. · If I were a cat, = I'd sleep all day. · If I met a famous actor, = I'd ask for a selfie..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I could speak every language, I'd travel the world.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm227S5.mp3"),
          options: [
            "If I could speak every language, I'd teach the world.",
            "If I can speak every language, I'll travel the world.",
            "If I could speak every language, I'd travel the world.",
          ],
          correctAnswer: "If I could speak every language, I'd travel the world.",
          hint: "Escute travel / teach e could / can.",
          explanation: "Ótimo ouvido! “If I could speak every language, I'd travel the world.”",
          correction: "A frase é **If I could speak every language, I'd travel the world.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu fosse rico, eu ajudaria minha família.",
          answer: ["If", "I", "were", "rich,", "I'd", "help", "my", "family"],
          bank: [
            "If",
            "I",
            "were",
            "rich,",
            "I'd",
            "help",
            "my",
            "family",
            "am",
            "will",
          ],
          hint: HINT,
          explanation: "Perfeito! “If I were rich, I'd help my family.” if + were, I'd.",
          correction: "O certo é **If I were rich, I'd help my family.** if + were, I'd.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If animals ",
          after: " talk, what would they say?",
          options: ["could", "can", "will"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! Impossível → could.",
          correction: "Quase! Impossível → **could**.",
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
          after: " (have) a million dollars, I'd give some to charity.",
          answer: "had",
          hint: HINT,
          explanation: "Isso! if + had.",
          correction: "A resposta é **had**. if + had.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I didn't have to work, I'd sleep until noon.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm227S9.mp3"),
          options: [
            "If I don't have to work, I'll sleep until noon.",
            "If I didn't have to work, I'd sleep until noon.",
            "If I didn't have to work, I'd sleep until ten.",
          ],
          correctAnswer: "If I didn't have to work, I'd sleep until noon.",
          hint: "Escute os tempos e noon / ten.",
          explanation: "Ótimo ouvido! “If I didn't have to work, I'd sleep until noon.”",
          correction: "A frase é **If I didn't have to work, I'd sleep until noon.** Use o botão 0.5× para ouvir de novo.",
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
          after: " a dog if my apartment was bigger.",
          options: ["will get", "get", "would get"],
          correctAnswer: "would get",
          hint: HINT,
          explanation: "Isso aí! Imaginário → would get. Lição completa! 🎉",
          correction: "Quase! Imaginário → **would get**.",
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

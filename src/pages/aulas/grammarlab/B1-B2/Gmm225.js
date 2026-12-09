import createLessonScreen from "../../LessonScreen";

// SET 16 (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 16 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**First conditional**: if + presente, will + verbo — possibilidade real no futuro: If it rains, we'll stay home. Depois do if NÃO use will.";
const HINT_2 =
  "**unless = if… not (a não ser que)**: You won't pass unless you study. (= if you don't study). Depois de unless, verbo afirmativo.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you freeze water, it ",
          after: " ice.",
          options: ["will became", "became", "becomes"],
          correctAnswer: "becomes",
          hint: "**Zero conditional**: if + presente, presente — fatos que são sempre verdade: If you heat ice, it melts.",
          explanation: "Isso aí! Fato → becomes.",
          correction: "Quase! Fato → **becomes**.",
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
          after: " time later, I'll call you.",
          options: ["have", "will have", "had"],
          correctAnswer: "have",
          hint: HINT,
          explanation: "Isso aí! Depois do if → have.",
          correction: "Quase! Depois do if → **have**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We'll go out ",
          after: " it rains. (a não ser que)",
          options: ["if", "when", "unless"],
          correctAnswer: "unless",
          hint: HINT_2,
          explanation: "Isso aí! unless.",
          correction: "Quase! **unless**.",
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
            ["If you heat ice,", "it melts."],
            ["If it rains,", "we'll stay home."],
            ["When I arrive,", "I'll call you."],
            ["If you're tired,", "go to bed."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Revisão de condicionais.",
          correction: "Esse par não combina. If you heat ice, = it melts. · If it rains, = we'll stay home. · When I arrive, = I'll call you. · If you're tired, = go to bed..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If you don't hurry, you'll miss the train.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm225S5.mp3"),
          options: [
            "Unless you hurry, you'll miss the plane.",
            "If you don't hurry, you'll miss the train.",
            "If you hurry, you'll catch the train.",
          ],
          correctAnswer: "If you don't hurry, you'll miss the train.",
          hint: "Escute com atenção cada parte.",
          explanation: "Ótimo ouvido! “If you don't hurry, you'll miss the train.”",
          correction: "A frase é **If you don't hurry, you'll miss the train.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "What will you do if you ",
          after: " (lose) your passport?",
          answer: "lose",
          hint: "**Negativa**: won't (= will not) ou if + don't/doesn't. Pergunta: What will you do if…?",
          explanation: "Isso! if + lose.",
          correction: "A resposta é **lose**. if + lose.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Quando eu chegar, eu te mando mensagem.",
          answer: ["When", "I", "arrive,", "I'll", "text", "you"],
          bank: ["When", "I", "arrive,", "I'll", "text", "you", "If", "will"],
          hint: "when = vai acontecer com certeza · if = talvez aconteça. Os dois usam presente: When I see him, I'll tell him.",
          explanation: "Perfeito! “When I arrive, I'll text you.” when + presente.",
          correction: "O certo é **When I arrive, I'll text you.** when + presente.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you see a shark, ",
          after: " out of the water!",
          options: ["get", "you get", "will get"],
          correctAnswer: "get",
          hint: "Na outra parte da frase pode vir imperativo (If you see her, tell her!) ou can / should / might (If you're tired, you can go home).",
          explanation: "Isso aí! Imperativo → get out.",
          correction: "Quase! Imperativo → **get** out.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I feel better tomorrow, I'll go to work.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm225S9.mp3"),
          options: [
            "If I feel better tomorrow, I'll go to work.",
            "If I feel better tomorrow, I'll go to school.",
            "When I feel better tomorrow, I'll go to work.",
          ],
          correctAnswer: "If I feel better tomorrow, I'll go to work.",
          hint: "Escute if / when e work / school.",
          explanation: "Ótimo ouvido! “If I feel better tomorrow, I'll go to work.”",
          correction: "A frase é **If I feel better tomorrow, I'll go to work.** Use o botão 0.5× para ouvir de novo.",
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
          after: " (not / come) unless you invite her.",
          answer: "will not come",
          instruction: "Use will, without contractions.",
          hint: HINT_2,
          explanation: "Isso! will not come. Set 16 completo! 🎉",
          correction: "A resposta é **will not come**. will not come.",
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

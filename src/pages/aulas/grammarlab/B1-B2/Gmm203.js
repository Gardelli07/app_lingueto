import createLessonScreen from "../../LessonScreen";

// Obligation & advice (B1-B2), aula 5 (Had better): conselho forte com consequência.
// Set 13 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**had better ('d better) + verbo**: conselho forte, com risco se não fizer. You'd better hurry, or you'll miss the bus. Negativa: 'd better not.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You'd ",
          after: " hurry, or you'll miss the bus.",
          options: ["best", "good", "better"],
          correctAnswer: "better",
          hint: HINT,
          explanation: "Isso aí! 'd better + verbo.",
          correction: "Quase! 'd **better** + verbo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We'd better ",
          after: " be late again. The boss is angry.",
          options: ["not", "don't", "no"],
          correctAnswer: "not",
          hint: HINT,
          explanation: "Isso aí! Negativa → 'd better not.",
          correction: "Quase! Negativa → 'd better **not**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "It's going to rain. You'd better ",
          after: " (take) an umbrella.",
          answer: "take",
          hint: HINT,
          explanation: "Isso! 'd better + take (sem to).",
          correction: "A resposta é **take**. 'd better + take (sem to).",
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
            ["You'd better go.", "É melhor você ir."],
            ["You'd better not lie.", "É melhor você não mentir."],
            ["We'd better hurry.", "É melhor a gente se apressar."],
            ["I'd better call her.", "É melhor eu ligar para ela."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Had better.",
          correction: "Esse par não combina. You'd better go. = É melhor você ir. · You'd better not lie. = É melhor você não mentir. · We'd better hurry. = É melhor a gente se apressar. · I'd better call her. = É melhor eu ligar para ela..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You'd better not forget her birthday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm203S5.mp3"),
          options: [
            "You'd better not forget his birthday.",
            "You'd better not forget her birthday.",
            "You'd better remember her birthday.",
          ],
          correctAnswer: "You'd better not forget her birthday.",
          hint: "Escute not forget / remember e her / his.",
          explanation: "Ótimo ouvido! “You'd better not forget her birthday.”",
          correction: "A frase é **You'd better not forget her birthday.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "É melhor eu ir embora agora.",
          answer: ["I'd", "better", "leave", "now"],
          bank: ["I'd", "better", "leave", "now", "to", "best"],
          hint: HINT,
          explanation: "Perfeito! “I'd better leave now.” 'd better + verbo.",
          correction: "O certo é **I'd better leave now.** 'd better + verbo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The store closes at 9. We'd better ",
          after: ".",
          options: ["go", "to go", "going"],
          correctAnswer: "go",
          hint: HINT,
          explanation: "Isso aí! 'd better + go.",
          correction: "Quase! 'd better + **go**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You'd better ",
          after: " tell anyone, or you'll be in trouble.",
          answer: "not",
          hint: HINT,
          explanation: "Isso! 'd better not.",
          correction: "A resposta é **not**. 'd better not.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We'd better book a table. It's Friday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm203S9.mp3"),
          options: [
            "We'd better book a taxi. It's Friday.",
            "We'd better book a table. It's Friday.",
            "We'd better book a table. It's Sunday.",
          ],
          correctAnswer: "We'd better book a table. It's Friday.",
          hint: "Escute table / taxi e Friday / Sunday.",
          explanation: "Ótimo ouvido! “We'd better book a table. It's Friday.”",
          correction: "A frase é **We'd better book a table. It's Friday.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The roads are icy. You ",
          after: " drive slowly.",
          options: ["'d best to", "better to", "'d better"],
          correctAnswer: "'d better",
          hint: HINT,
          explanation: "Isso aí! Conselho forte → 'd better. Lição completa! 🎉",
          correction: "Quase! Conselho forte → **'d better**.",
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

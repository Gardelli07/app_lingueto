import createLessonScreen from "../../LessonScreen";

// Obligation & advice (B1-B2), aula 1 (Must / mustn't): obrigação forte e proibição.
// Set 13 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**must + verbo**: obrigação forte (muitas vezes regra ou opinião do falante). mustn't = proibido: You mustn't park here.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " wear a seatbelt. It's the law.",
          options: ["must", "mustn't", "must to"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Obrigação forte → must.",
          correction: "Quase! Obrigação forte → **must**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " smoke in the hospital.",
          options: ["must", "don't must", "mustn't"],
          correctAnswer: "mustn't",
          hint: HINT,
          explanation: "Isso aí! Proibido → mustn't.",
          correction: "Quase! Proibido → **mustn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I must ",
          after: " (call) my mother today.",
          answer: "call",
          hint: HINT,
          explanation: "Isso! must + call (sem to).",
          correction: "A resposta é **call**. must + call (sem to).",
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
            ["You must stop.", "Você tem que parar."],
            ["You mustn't run.", "É proibido correr."],
            ["I must go.", "Eu preciso ir."],
            ["We mustn't be late.", "Não podemos atrasar."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Must e mustn't.",
          correction: "Esse par não combina. You must stop. = Você tem que parar. · You mustn't run. = É proibido correr. · I must go. = Eu preciso ir. · We mustn't be late. = Não podemos atrasar..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Passengers must show their tickets.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm199S5.mp3"),
          options: [
            "Passengers mustn't show their tickets.",
            "Passengers must show their tickets.",
            "Passengers must show their passports.",
          ],
          correctAnswer: "Passengers must show their tickets.",
          hint: "Escute must / mustn't e tickets / passports.",
          explanation: "Ótimo ouvido! “Passengers must show their tickets.”",
          correction: "A frase é **Passengers must show their tickets.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você não pode tocar nisso!",
          answer: ["You", "mustn't", "touch", "that"],
          bank: ["You", "mustn't", "touch", "that", "don't", "to"],
          hint: HINT,
          explanation: "Perfeito! “You mustn't touch that!” Proibição → mustn't.",
          correction: "O certo é **You mustn't touch that!** Proibição → mustn't.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Students ",
          after: " use their phones during the exam.",
          options: ["mustn't", "must", "must to"],
          correctAnswer: "mustn't",
          hint: HINT,
          explanation: "Isso aí! Proibido → mustn't.",
          correction: "Quase! Proibido → **mustn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You must ",
          after: " (be) quiet in the library.",
          answer: "be",
          hint: HINT,
          explanation: "Isso! must + be.",
          correction: "A resposta é **be**. must + be.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You mustn't tell anyone about this.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm199S9.mp3"),
          options: [
            "You must tell everyone about this.",
            "You mustn't tell anyone about this.",
            "You mustn't tell anyone about that.",
          ],
          correctAnswer: "You mustn't tell anyone about this.",
          hint: "Escute mustn't / must e this / that.",
          explanation: "Ótimo ouvido! “You mustn't tell anyone about this.”",
          correction: "A frase é **You mustn't tell anyone about this.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's a great film. You ",
          after: " see it!",
          options: ["mustn't", "must to", "must"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Recomendação forte → must see it. Lição completa! 🎉",
          correction: "Quase! Recomendação forte → **must** see it.",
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

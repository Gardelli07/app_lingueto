import createLessonScreen from "../../LessonScreen";

// Present perfect continuous (B1-B2), aula 3 (For and since): for + período · since + ponto de partida.
// Set 7 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "for + período (for two hours, for a week) · since + ponto de partida (since 9 a.m., since Monday, since 2020).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I've been studying ",
          after: " three hours.",
          options: ["since", "ago", "for"],
          correctAnswer: "for",
          hint: HINT,
          explanation: "Isso aí! three hours = período → for.",
          correction: "Quase! Período → **for**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's been working here ",
          after: " May.",
          options: ["for", "since", "ago"],
          correctAnswer: "since",
          hint: HINT,
          explanation: "Mandou bem! May = ponto de partida → since.",
          correction: "Quase! Mês de início → **since**.",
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
            ["for two weeks", "há duas semanas"],
            ["since Monday", "desde segunda"],
            ["for ages", "há muito tempo"],
            ["since 2020", "desde 2020"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Perfeito! for × since.",
          correction: "Esse par não combina. for = há (período) · since = desde (ponto de partida).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We've been living here ",
          after: " 2019.",
          answer: "since",
          hint: HINT,
          explanation: "Isso! 2019 = ponto de partida → since.",
          correction: "A resposta é **since**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He's been running for an hour.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm161S5.mp3"),
          options: [
            "He's been running for an hour.",
            "He's been running since an hour.",
            "He's been running for half an hour.",
          ],
          correctAnswer: "He's been running for an hour.",
          hint: "Escute for e o tempo: an hour ou half an hour.",
          explanation: "Ótimo ouvido! for an hour.",
          correction: "A frase é **He's been running for an hour.** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's been snowing ",
          after: " last night.",
          options: ["since", "for", "from"],
          correctAnswer: "since",
          hint: HINT,
          explanation: "Mandou bem! last night = ponto de partida → since.",
          correction: "Quase! Desde ontem à noite → **since** last night.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Estou esperando há vinte minutos.",
          answer: ["I've", "been", "waiting", "for", "twenty", "minutes"],
          bank: [
            "I've",
            "been",
            "waiting",
            "for",
            "twenty",
            "minutes",
            "since",
            "wait",
          ],
          hint: HINT,
          explanation: "Perfeito! “I've been waiting for twenty minutes.”",
          correction: "O certo é **I've been waiting for twenty minutes.** Período → for.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They've been dating ",
          after: " six months.",
          answer: "for",
          hint: HINT,
          explanation: "Isso! six months = período → for.",
          correction: "A resposta é **for**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I've been learning English since I was ten.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm161S9.mp3"),
          options: [
            "I've been learning English for ten years.",
            "I've been learning Spanish since I was ten.",
            "I've been learning English since I was ten.",
          ],
          correctAnswer: "I've been learning English since I was ten.",
          hint: "Escute since I was ten ou for ten years, e o idioma.",
          explanation: "Perfeito! since + frase (I was ten).",
          correction: "A frase é **I've been learning English since I was ten.** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's been feeling sick ",
          after: " she ate that fish.",
          options: ["for", "since", "ago"],
          correctAnswer: "since",
          hint: HINT,
          explanation: "Mandou bem! since + momento (she ate…). Lição completa! 🎉",
          correction: "Quase lá! Ponto de partida → **since**.",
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

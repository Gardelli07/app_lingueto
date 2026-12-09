import createLessonScreen from "../../LessonScreen";

// Past perfect (B1-B2), aula 1 (Form): had + particípio.
// Set 8 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**had + particípio para todas as pessoas**: I had left · she had left. Contração: I'd left.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The film ",
          after: " started when we arrived.",
          options: ["had", "has", "have"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Past perfect: had + particípio.",
          correction: "Quase! Past perfect: **had** + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She had ",
          after: " the house before the storm.",
          options: ["leave", "leaving", "left"],
          correctAnswer: "left",
          hint: HINT,
          explanation: "Isso aí! had + particípio: left.",
          correction: "Quase! had + particípio: **left**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They had ",
          after: " (eat) everything by 9 p.m.",
          answer: "eaten",
          hint: HINT,
          explanation: "Isso! eat → ate → eaten.",
          correction: "A resposta é **eaten**. eat → ate → eaten.",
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
            ["had gone", "tinha ido"],
            ["had seen", "tinha visto"],
            ["had finished", "tinha terminado"],
            ["had forgotten", "tinha esquecido"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! O past perfect = “tinha + particípio”.",
          correction: "Esse par não combina. had gone = tinha ido · had seen = tinha visto · had finished = tinha terminado · had forgotten = tinha esquecido.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'd already eaten when she called.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm166S5.mp3"),
          options: [
            "I'd already eaten when she came.",
            "I'd already eaten when she called.",
            "I'll already eat when she calls.",
          ],
          correctAnswer: "I'd already eaten when she called.",
          hint: "Escute I'd already eaten e o final: called ou came.",
          explanation: "Ótimo ouvido! “I'd already eaten when she called.”",
          correction: "A frase é **I'd already eaten when she called.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu tinha perdido minhas chaves.",
          answer: ["I", "had", "lost", "my", "keys"],
          bank: ["I", "had", "lost", "my", "keys", "has", "lose"],
          hint: HINT,
          explanation: "Perfeito! “I had lost my keys.” had + lost.",
          correction: "O certo é **I had lost my keys.** had + lost.",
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
          after: " never seen snow before that trip.",
          options: ["had", "have", "were"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! had never seen (antes da viagem).",
          correction: "Quase! **had** never seen (antes da viagem).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He'd ",
          after: " (forget) my birthday.",
          answer: "forgotten",
          hint: HINT,
          explanation: "Isso! forget → forgot → forgotten.",
          correction: "A resposta é **forgotten**. forget → forgot → forgotten.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The train had already left.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm166S9.mp3"),
          options: [
            "The train has already left.",
            "The plane had already left.",
            "The train had already left.",
          ],
          correctAnswer: "The train had already left.",
          hint: "Escute had ou has, e train ou plane.",
          explanation: "Ótimo ouvido! “The train had already left.”",
          correction: "A frase é **The train had already left.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By 2020, she ",
          after: " written three novels.",
          options: ["has", "had", "did"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! By 2020 (passado) → had written. Lição completa! 🎉",
          correction: "Quase! By 2020 (passado) → **had** written.",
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

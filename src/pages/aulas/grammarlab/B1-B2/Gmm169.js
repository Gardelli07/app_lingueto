import createLessonScreen from "../../LessonScreen";

// Past perfect (B1-B2), aula 4 (By the time / already / never… before): expressões comuns.
// Set 8 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "By the time + past simple, … had + particípio. already / never … before combinam com o past perfect.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By the time we arrived, the shop ",
          after: ".",
          options: ["has closed", "had closed", "closes"],
          correctAnswer: "had closed",
          hint: HINT,
          explanation: "Isso aí! By the time + passado → had closed.",
          correction: "Quase! By the time + passado → **had closed**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I had ",
          after: " finished when she called.",
          options: ["already", "yet", "since"],
          correctAnswer: "already",
          hint: HINT,
          explanation: "Isso aí! already = já (antes).",
          correction: "Quase! **already** = já (antes).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She had never ",
          after: " (see) the ocean before.",
          answer: "seen",
          hint: HINT,
          explanation: "Isso! never … before → had never seen.",
          correction: "A resposta é **seen**. never … before → had never seen.",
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
            ["by the time", "quando / até o momento em que"],
            ["already", "já"],
            ["never… before", "nunca… antes"],
            ["just", "acabado de"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Expressões do past perfect.",
          correction: "Esse par não combina. by the time = quando / até o momento em que · already = já · never… before = nunca… antes · just = acabado de.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By the time I woke up, everyone had gone.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm169S5.mp3"),
          options: [
            "By the time I got up, everyone had gone.",
            "By the time I woke up, everyone was gone.",
            "By the time I woke up, everyone had gone.",
          ],
          correctAnswer: "By the time I woke up, everyone had gone.",
          hint: "Escute woke up ou got up, e had gone.",
          explanation: "Ótimo ouvido! “By the time I woke up, everyone had gone.”",
          correction: "A frase é **By the time I woke up, everyone had gone.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu nunca tinha comido sushi antes.",
          answer: ["I", "had", "never", "eaten", "sushi", "before"],
          bank: ["I", "had", "never", "eaten", "sushi", "before", "ate", "have"],
          hint: HINT,
          explanation: "Perfeito! “I had never eaten sushi before.” never … before.",
          correction: "O certo é **I had never eaten sushi before.** never … before.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " the time the police came, the thief had escaped.",
          options: ["Since", "By", "Until"],
          correctAnswer: "By",
          hint: HINT,
          explanation: "Isso aí! By the time…",
          correction: "Quase! **By** the time…",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The concert had ",
          after: " (just) started when we got in.",
          answer: "just",
          hint: HINT,
          explanation: "Isso! had just = tinha acabado de.",
          correction: "A resposta é **just**. had just = tinha acabado de.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She had already gone home.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm169S9.mp3"),
          options: [
            "She had already gone home.",
            "She has already gone home.",
            "She had already come home.",
          ],
          correctAnswer: "She had already gone home.",
          hint: "Escute had ou has, e gone ou come.",
          explanation: "Ótimo ouvido! “She had already gone home.”",
          correction: "A frase é **She had already gone home.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By the time I was 20, I ",
          after: " in four countries.",
          options: ["have lived", "live", "had lived"],
          correctAnswer: "had lived",
          hint: HINT,
          explanation: "Isso aí! Até os 20 (passado) → had lived. Lição completa! 🎉",
          correction: "Quase! Até os 20 (passado) → **had lived**.",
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

import createLessonScreen from "../../LessonScreen";

// Future continuous & future perfect (B1-B2), aula 6 (Review): Revisão do Set 11.
// Set 11 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**will be + -ing**: ação em andamento num momento do futuro. This time tomorrow, I'll be flying to Rome.";
const HINT_2 =
  "**will have + particípio**: ação que vai estar concluída antes de um momento do futuro. By 2030, I'll have finished my degree.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This time tomorrow, I ",
          after: " on a plane.",
          options: ["'ll be sitting", "'ll have sat", "sit"],
          correctAnswer: "'ll be sitting",
          hint: HINT,
          explanation: "Isso aí! Em andamento → 'll be sitting.",
          correction: "Quase! Em andamento → **'ll be sitting**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By next summer, she ",
          after: " university.",
          options: ["will be finishing", "finishes", "will have finished"],
          correctAnswer: "will have finished",
          hint: HINT_2,
          explanation: "Isso aí! Concluído até o verão → will have finished.",
          correction: "Quase! Concluído até o verão → **will have finished**.",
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
            ["will be + -ing", "em andamento no futuro"],
            ["will have + particípio", "concluído até um momento"],
            ["by", "até / antes de"],
            ["Will you be…?", "pergunta educada"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: "Em andamento no momento → will be + -ing. Já concluído até o momento → will have + particípio. Decisão / previsão simples → will.",
          explanation: "Mandou bem! Revisão do set.",
          correction: "Esse par não combina. will be + -ing = em andamento no futuro · will have + particípio = concluído até um momento · by = até / antes de · Will you be…? = pergunta educada.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Will you be ",
          after: " (go) to the party?",
          answer: "going",
          hint: "Will you be + -ing…? é um jeito educado de perguntar os planos de alguém, sem pressionar: Will you be using the car tonight?",
          explanation: "Isso! Will you be + going.",
          correction: "A resposta é **going**. Will you be + going.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By the time we get there, the party will have ended.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm191S5.mp3"),
          options: [
            "By the time we get there, the party will be ending.",
            "By the time we get there, the party will have ended.",
            "By the time we get home, the party will have ended.",
          ],
          correctAnswer: "By the time we get there, the party will have ended.",
          hint: "Escute have ended / be ending e there / home.",
          explanation: "Ótimo ouvido! “By the time we get there, the party will have ended.”",
          correction: "A frase é **By the time we get there, the party will have ended.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu vou estar esperando por você.",
          answer: ["I'll", "be", "waiting", "for", "you"],
          bank: ["I'll", "be", "waiting", "for", "you", "wait", "have"],
          hint: HINT,
          explanation: "Perfeito! “I'll be waiting for you.” will be + -ing.",
          correction: "O certo é **I'll be waiting for you.** will be + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "They ",
          after: " the bridge by 2028.",
          options: ["will have built", "will be built", "build"],
          correctAnswer: "will have built",
          hint: HINT_2,
          explanation: "Isso aí! Concluído até 2028 → will have built.",
          correction: "Quase! Concluído até 2028 → **will have built**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'll have finished ",
          after: " the time you come back.",
          answer: "by",
          hint: "by + momento (by Friday, by 6 p.m.) = até / antes de. By the time + presente, … will have + particípio.",
          explanation: "Isso! by the time…",
          correction: "A resposta é **by**. by the time…",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Will you be using the printer this afternoon?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm191S9.mp3"),
          options: [
            "Will you be using the printer this evening?",
            "Will you be using the printer this afternoon?",
            "Have you used the printer this afternoon?",
          ],
          correctAnswer: "Will you be using the printer this afternoon?",
          hint: "Escute Will you be using e afternoon / evening.",
          explanation: "Ótimo ouvido! “Will you be using the printer this afternoon?”",
          correction: "A frase é **Will you be using the printer this afternoon?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "In two hours, we ",
          after: " Paris. We're almost there!",
          options: ["'ll be reaching", "reached", "'ll have reached"],
          correctAnswer: "'ll have reached",
          hint: HINT_2,
          explanation: "Isso aí! Concluído em duas horas → 'll have reached. Set 11 completo! 🎉",
          correction: "Quase! Concluído em duas horas → **'ll have reached**.",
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

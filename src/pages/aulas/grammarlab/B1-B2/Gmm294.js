import createLessonScreen from "../../LessonScreen";

// Verb patterns (B1-B2), aula 3 (Make + someone + verb): obrigar / fazer alguém.
// Set 27 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**make + pessoa + verbo (sem to) = obrigar / fazer alguém**: My boss made me work late. That film made me cry.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My boss made me ",
          after: " late.",
          options: ["work", "to work", "working"],
          correctAnswer: "work",
          hint: HINT,
          explanation: "Isso aí! make + me + work (sem to).",
          correction: "Quase! make + me + **work** (sem to).",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That movie made me ",
          after: ".",
          options: ["to cry", "cry", "crying"],
          correctAnswer: "cry",
          hint: HINT,
          explanation: "Isso aí! make + me + cry.",
          correction: "Quase! make + me + **cry**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The teacher made us ",
          after: " (rewrite) the essay.",
          answer: "rewrite",
          hint: HINT,
          explanation: "Isso! make + us + rewrite.",
          correction: "A resposta é **rewrite**. make + us + rewrite.",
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
            ["made me laugh", "me fez rir"],
            ["made me wait", "me fez esperar"],
            ["made me cry", "me fez chorar"],
            ["made me feel", "me fez sentir"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Make + pessoa + verbo.",
          correction: "Esse par não combina. made me laugh = me fez rir · made me wait = me fez esperar · made me cry = me fez chorar · made me feel = me fez sentir.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The cold weather made me want to go back to Florida.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm294S5.mp3"),
          options: [
            "The cold weather made me want to go back to Florida.",
            "The hot weather made me want to go back to Florida.",
            "The cold weather made me want to go back to Brazil.",
          ],
          correctAnswer: "The cold weather made me want to go back to Florida.",
          hint: "Escute cold / hot e Florida / Brazil.",
          explanation: "Ótimo ouvido! “The cold weather made me want to go back to Florida.”",
          correction: "A frase é **The cold weather made me want to go back to Florida.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela me fez prometer.",
          answer: ["She", "made", "me", "promise"],
          bank: ["She", "made", "me", "promise", "to", "making"],
          hint: HINT,
          explanation: "Perfeito! “She made me promise.” make + me + verbo.",
          correction: "O certo é **She made me promise.** make + me + verbo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't make me ",
          after: " it again!",
          options: ["to say", "saying", "say"],
          correctAnswer: "say",
          hint: HINT,
          explanation: "Isso aí! make + me + say.",
          correction: "Quase! make + me + **say**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The long flight made the kids ",
          after: " (feel) tired.",
          answer: "feel",
          hint: HINT,
          explanation: "Isso! make + kids + feel.",
          correction: "A resposta é **feel**. make + kids + feel.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You always make me smile.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm294S9.mp3"),
          options: [
            "You always make me laugh.",
            "You always make me smile.",
            "You never make me smile.",
          ],
          correctAnswer: "You always make me smile.",
          hint: "Escute smile / laugh e always / never.",
          explanation: "Ótimo ouvido! “You always make me smile.”",
          correction: "A frase é **You always make me smile.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The police made him ",
          after: " out of the car.",
          options: ["to get", "get", "getting"],
          correctAnswer: "get",
          hint: HINT,
          explanation: "Isso aí! make + him + get. Lição completa! 🎉",
          correction: "Quase! make + him + **get**.",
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

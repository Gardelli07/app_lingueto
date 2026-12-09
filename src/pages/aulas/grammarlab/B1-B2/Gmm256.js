import createLessonScreen from "../../LessonScreen";

// Passive in other tenses & have something done (B1-B2), aula 4 (Have something done): pagar alguém para fazer.
// Set 21 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**have + objeto + particípio = pagar alguém para fazer**: I had my hair cut. (Não fui eu que cortei.) Tempos: I 'm having my car repaired. I had it done.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " my hair cut yesterday.",
          options: ["had", "have", "did"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Passado → had my hair cut.",
          correction: "Quase! Passado → **had** my hair cut.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's having her nails ",
          after: " now.",
          options: ["do", "did", "done"],
          correctAnswer: "done",
          hint: HINT,
          explanation: "Isso aí! have + objeto + done.",
          correction: "Quase! have + objeto + **done**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We had our house ",
          after: " (paint) last year.",
          answer: "painted",
          hint: HINT,
          explanation: "Isso! had + house + painted.",
          correction: "A resposta é **painted**. had + house + painted.",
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
            ["I had my hair cut.", "Cortei o cabelo (no salão)."],
            ["I cut my hair.", "Eu mesmo cortei meu cabelo."],
            [
              "She's having her car repaired.",
              "Ela está mandando consertar o carro.",
            ],
            ["We had the house cleaned.", "Mandamos limpar a casa."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Have something done.",
          correction: "Esse par não combina. I had my hair cut. = Cortei o cabelo (no salão). · I cut my hair. = Eu mesmo cortei meu cabelo. · She's having her car repaired. = Ela está mandando consertar o carro. · We had the house cleaned. = Mandamos limpar a casa..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'm having my car repaired this week.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm256S5.mp3"),
          options: [
            "I'm repairing my car this week.",
            "I'm having my car repaired this week.",
            "I'm having my car washed this week.",
          ],
          correctAnswer: "I'm having my car repaired this week.",
          hint: "Escute having repaired / repairing e repaired / washed.",
          explanation: "Ótimo ouvido! “I'm having my car repaired this week.”",
          correction: "A frase é **I'm having my car repaired this week.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu mandei fazer um terno.",
          answer: ["I", "had", "a", "suit", "made"],
          bank: ["I", "had", "a", "suit", "made", "make", "did"],
          hint: HINT,
          explanation: "Perfeito! “I had a suit made.” had + objeto + particípio.",
          correction: "O certo é **I had a suit made.** had + objeto + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Where do you ",
          after: " your hair done?",
          options: ["have", "had", "having"],
          correctAnswer: "have",
          hint: HINT,
          explanation: "Isso aí! Presente → have your hair done.",
          correction: "Quase! Presente → **have** your hair done.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You should have your eyes ",
          after: " (test).",
          answer: "tested",
          hint: HINT,
          explanation: "Isso! have + eyes + tested.",
          correction: "A resposta é **tested**. have + eyes + tested.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We're going to have the kitchen redecorated.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm256S9.mp3"),
          options: [
            "We're going to have the bathroom redecorated.",
            "We're going to redecorate the kitchen.",
            "We're going to have the kitchen redecorated.",
          ],
          correctAnswer: "We're going to have the kitchen redecorated.",
          hint: "Escute kitchen / bathroom e quem faz.",
          explanation: "Ótimo ouvido! “We're going to have the kitchen redecorated.”",
          correction: "A frase é **We're going to have the kitchen redecorated.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He had his phone ",
          after: " last week.",
          options: ["stole", "steal", "stolen"],
          correctAnswer: "stolen",
          hint: HINT,
          explanation: "Isso aí! Algo ruim que aconteceu → had his phone stolen. Lição completa! 🎉",
          correction: "Quase! Algo ruim que aconteceu → had his phone **stolen**.",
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

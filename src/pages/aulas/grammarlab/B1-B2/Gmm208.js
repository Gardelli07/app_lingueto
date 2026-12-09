import createLessonScreen from "../../LessonScreen";

// SET 14 (B1-B2), aula 3 (Might / may / could): possibilidade.
// Set 14 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**might / may / could + verbo = talvez, é possível (uns 50%)**: She might be at home. Negativa: might not / may not (não use couldn't para 'talvez não').";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm not sure where she is. She ",
          after: " be at home.",
          options: ["might", "must", "can't"],
          correctAnswer: "might",
          hint: HINT,
          explanation: "Isso aí! Não tenho certeza → might be.",
          correction: "Quase! Não tenho certeza → **might** be.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Take an umbrella. It ",
          after: " rain later.",
          options: ["can't", "must", "may"],
          correctAnswer: "may",
          hint: HINT,
          explanation: "Isso aí! Talvez chova → may rain.",
          correction: "Quase! Talvez chova → **may** rain.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I don't know. He might ",
          after: " (be) in the kitchen.",
          answer: "be",
          hint: HINT,
          explanation: "Isso! might + be.",
          correction: "A resposta é **be**. might + be.",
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
            ["She might be late.", "Ela talvez se atrase."],
            ["It may rain.", "Pode ser que chova."],
            ["He could be ill.", "Ele pode estar doente."],
            ["They might not come.", "Talvez eles não venham."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Possibilidade.",
          correction: "Esse par não combina. She might be late. = Ela talvez se atrase. · It may rain. = Pode ser que chova. · He could be ill. = Ele pode estar doente. · They might not come. = Talvez eles não venham..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We might go to the beach this weekend.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm208S5.mp3"),
          options: [
            "We must go to the beach this weekend.",
            "We might go to the beach this weekend.",
            "We might go to the beach next weekend.",
          ],
          correctAnswer: "We might go to the beach this weekend.",
          hint: "Escute might / must e this / next.",
          explanation: "Ótimo ouvido! “We might go to the beach this weekend.”",
          correction: "A frase é **We might go to the beach this weekend.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Talvez ela não saiba a resposta.",
          answer: ["She", "might", "not", "know", "the", "answer"],
          bank: ["She", "might", "not", "know", "the", "answer", "can't", "knows"],
          hint: HINT,
          explanation: "Perfeito! “She might not know the answer.” Talvez não → might not.",
          correction: "O certo é **She might not know the answer.** Talvez não → might not.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't call him now. He ",
          after: " be sleeping.",
          options: ["could", "mustn't", "can"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! Possibilidade → could be sleeping.",
          correction: "Quase! Possibilidade → **could** be sleeping.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I may ",
          after: " (not) have time tomorrow. I'm very busy.",
          answer: "not",
          hint: HINT,
          explanation: "Isso! may not = talvez não.",
          correction: "A resposta é **not**. may not = talvez não.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "That could be the answer to our problem.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm208S9.mp3"),
          options: [
            "That can't be the answer to our problem.",
            "That could be the answer to our problem.",
            "That could be the answer to your problem.",
          ],
          correctAnswer: "That could be the answer to our problem.",
          hint: "Escute could / can't e our / your.",
          explanation: "Ótimo ouvido! “That could be the answer to our problem.”",
          correction: "A frase é **That could be the answer to our problem.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Ask Tom. He ",
          after: " know the answer.",
          options: ["can't", "mustn't", "may"],
          correctAnswer: "may",
          hint: HINT,
          explanation: "Isso aí! Talvez saiba → may know. Lição completa! 🎉",
          correction: "Quase! Talvez saiba → **may** know.",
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

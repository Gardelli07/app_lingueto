import createLessonScreen from "../../LessonScreen";

// SET 15 (B1-B2), aula 2 (Could have): possibilidade no passado que não aconteceu.
// Set 15 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "could have + particípio = poderia ter feito (era possível, mas não aconteceu): You could have called me!";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Why didn't you ask me? I ",
          after: " helped you.",
          options: ["could have", "could", "can have"],
          correctAnswer: "could have",
          hint: HINT,
          explanation: "Isso aí! Era possível → could have helped.",
          correction: "Quase! Era possível → **could have** helped.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Be careful! You ",
          after: " fallen!",
          options: ["could", "can have", "could have"],
          correctAnswer: "could have",
          hint: HINT,
          explanation: "Isso aí! Quase aconteceu → could have fallen.",
          correction: "Quase! Quase aconteceu → **could have** fallen.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You could have ",
          after: " (call) me! I was worried.",
          answer: "called",
          hint: HINT,
          explanation: "Isso! could have + called.",
          correction: "A resposta é **called**. could have + called.",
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
            ["You could have called.", "Você poderia ter ligado."],
            ["I could have won.", "Eu poderia ter ganhado."],
            ["It could have been worse.", "Poderia ter sido pior."],
            ["We could have died!", "A gente poderia ter morrido!"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Could have.",
          correction: "Esse par não combina. You could have called. = Você poderia ter ligado. · I could have won. = Eu poderia ter ganhado. · It could have been worse. = Poderia ter sido pior. · We could have died! = A gente poderia ter morrido!.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It could have been much worse.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm213S5.mp3"),
          options: [
            "It could have been much worse.",
            "It couldn't have been much worse.",
            "It could have been much better.",
          ],
          correctAnswer: "It could have been much worse.",
          hint: "Escute could / couldn't e worse / better.",
          explanation: "Ótimo ouvido! “It could have been much worse.”",
          correction: "A frase é **It could have been much worse.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós poderíamos ter pegado o trem.",
          answer: ["We", "could", "have", "taken", "the", "train"],
          bank: ["We", "could", "have", "taken", "the", "train", "took", "can"],
          hint: HINT,
          explanation: "Perfeito! “We could have taken the train.” could have + particípio.",
          correction: "O certo é **We could have taken the train.** could have + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She ",
          after: " been a great doctor, but she chose music.",
          options: ["could", "must", "could have"],
          correctAnswer: "could have",
          hint: HINT,
          explanation: "Isso aí! Possibilidade não realizada → could have been.",
          correction: "Quase! Possibilidade não realizada → **could have** been.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I could have ",
          after: " (buy) it cheaper online.",
          answer: "bought",
          hint: HINT,
          explanation: "Isso! could have + bought.",
          correction: "A resposta é **bought**. could have + bought.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You could have told me before!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm213S9.mp3"),
          options: [
            "You should have told me before!",
            "You could have told me before!",
            "You could have told me later!",
          ],
          correctAnswer: "You could have told me before!",
          hint: "Escute could / should e before / later.",
          explanation: "Ótimo ouvido! “You could have told me before!”",
          correction: "A frase é **You could have told me before!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The test was easy. I ",
          after: " done better.",
          options: ["can have", "could have", "could has"],
          correctAnswer: "could have",
          hint: HINT,
          explanation: "Isso aí! Era possível → could have done better. Lição completa! 🎉",
          correction: "Quase! Era possível → **could have** done better.",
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

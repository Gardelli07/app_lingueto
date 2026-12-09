import createLessonScreen from "../../LessonScreen";

// SET 15 (B1-B2), aula 3 (Must have): dedução certa sobre o passado.
// Set 15 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "must have + particípio = com certeza aconteceu (dedução sobre o passado): Her bag is gone. She must have left.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Her bag is gone. She ",
          after: " left.",
          options: ["must", "must had", "must have"],
          correctAnswer: "must have",
          hint: HINT,
          explanation: "Isso aí! Dedução sobre o passado → must have left.",
          correction: "Quase! Dedução sobre o passado → **must have** left.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The ground is wet. It ",
          after: " rained last night.",
          options: ["must have", "must", "can't have"],
          correctAnswer: "must have",
          hint: HINT,
          explanation: "Isso aí! Chão molhado → must have rained.",
          correction: "Quase! Chão molhado → **must have** rained.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He didn't answer. He must have ",
          after: " (be) asleep.",
          answer: "been",
          hint: HINT,
          explanation: "Isso! must have + been.",
          correction: "A resposta é **been**. must have + been.",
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
            ["She must have forgotten.", "Ela deve ter esquecido."],
            ["They must have left.", "Eles devem ter ido embora."],
            ["You must have been tired.", "Você devia estar cansado."],
            ["It must have cost a lot.", "Deve ter custado caro."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Must have.",
          correction: "Esse par não combina. She must have forgotten. = Ela deve ter esquecido. · They must have left. = Eles devem ter ido embora. · You must have been tired. = Você devia estar cansado. · It must have cost a lot. = Deve ter custado caro..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You must have been very worried.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm214S5.mp3"),
          options: [
            "You can't have been very worried.",
            "You must have been very worried.",
            "You must have been very hungry.",
          ],
          correctAnswer: "You must have been very worried.",
          hint: "Escute must / can't e worried / hungry.",
          explanation: "Ótimo ouvido! “You must have been very worried.”",
          correction: "A frase é **You must have been very worried.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu devo ter perdido minhas chaves.",
          answer: ["I", "must", "have", "lost", "my", "keys"],
          bank: ["I", "must", "have", "lost", "my", "keys", "lose", "had"],
          hint: HINT,
          explanation: "Perfeito! “I must have lost my keys.” must have + particípio.",
          correction: "O certo é **I must have lost my keys.** must have + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She speaks perfect English. She ",
          after: " lived in London.",
          options: ["must have", "can't have", "must"],
          correctAnswer: "must have",
          hint: HINT,
          explanation: "Isso aí! Dedução → must have lived.",
          correction: "Quase! Dedução → **must have** lived.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Tom isn't here. He must have ",
          after: " (go) home.",
          answer: "gone",
          hint: HINT,
          explanation: "Isso! must have + gone.",
          correction: "A resposta é **gone**. must have + gone.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They must have missed the train.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm214S9.mp3"),
          options: [
            "They might have missed the train.",
            "They must have missed the plane.",
            "They must have missed the train.",
          ],
          correctAnswer: "They must have missed the train.",
          hint: "Escute must / might e train / plane.",
          explanation: "Ótimo ouvido! “They must have missed the train.”",
          correction: "A frase é **They must have missed the train.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The window is broken. Someone ",
          after: " thrown a ball.",
          options: ["mustn't have", "must", "must have"],
          correctAnswer: "must have",
          hint: HINT,
          explanation: "Isso aí! Dedução → must have thrown. Lição completa! 🎉",
          correction: "Quase! Dedução → **must have** thrown.",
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

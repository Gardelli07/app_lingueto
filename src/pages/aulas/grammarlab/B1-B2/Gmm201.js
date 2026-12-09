import createLessonScreen from "../../LessonScreen";

// Obligation & advice (B1-B2), aula 3 (Mustn't or don't have to?): proibido × não precisa.
// Set 13 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "mustn't = é proibido, não faça! · don't have to = não é necessário, você escolhe.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " tell anyone. It's a secret!",
          options: ["don't have to", "mustn't", "needn't"],
          correctAnswer: "mustn't",
          hint: HINT,
          explanation: "Isso aí! Proibido → mustn't.",
          correction: "Quase! Proibido → **mustn't**.",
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
          after: " come to the party if you don't want to.",
          options: ["mustn't", "must", "don't have to"],
          correctAnswer: "don't have to",
          hint: HINT,
          explanation: "Isso aí! Opcional → don't have to.",
          correction: "Quase! Opcional → **don't have to**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "It's free! You don't have ",
          after: " (to) pay.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! don't have to = não precisa.",
          correction: "A resposta é **to**. don't have to = não precisa.",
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
            ["You mustn't swim here.", "É proibido nadar aqui."],
            ["You don't have to swim.", "Você não precisa nadar."],
            ["You mustn't be late.", "Você não pode se atrasar."],
            ["You don't have to dress up.", "Não precisa se arrumar."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Proibido × opcional.",
          correction: "Esse par não combina. You mustn't swim here. = É proibido nadar aqui. · You don't have to swim. = Você não precisa nadar. · You mustn't be late. = Você não pode se atrasar. · You don't have to dress up. = Não precisa se arrumar..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You don't have to bring anything.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm201S5.mp3"),
          options: [
            "You don't have to bring anything.",
            "You mustn't bring anything.",
            "You don't have to buy anything.",
          ],
          correctAnswer: "You don't have to bring anything.",
          hint: "Escute don't have to / mustn't e bring / buy.",
          explanation: "Ótimo ouvido! “You don't have to bring anything.”",
          correction: "A frase é **You don't have to bring anything.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você não pode estacionar aqui.",
          answer: ["You", "mustn't", "park", "here"],
          bank: ["You", "mustn't", "park", "here", "don't", "have"],
          hint: HINT,
          explanation: "Perfeito! “You mustn't park here.” Proibido → mustn't.",
          correction: "O certo é **You mustn't park here.** Proibido → mustn't.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Visitors ",
          after: " feed the animals. It's dangerous.",
          options: ["mustn't", "don't have to", "needn't"],
          correctAnswer: "mustn't",
          hint: HINT,
          explanation: "Isso aí! Perigoso, proibido → mustn't.",
          correction: "Quase! Perigoso, proibido → **mustn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You don't have ",
          after: " (to) wear a tie. It's casual.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! don't have to = opcional.",
          correction: "A resposta é **to**. don't have to = opcional.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You mustn't use your phone while driving.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm201S9.mp3"),
          options: [
            "You don't have to use your phone while driving.",
            "You mustn't use your phone while eating.",
            "You mustn't use your phone while driving.",
          ],
          correctAnswer: "You mustn't use your phone while driving.",
          hint: "Escute mustn't / don't have to e driving / eating.",
          explanation: "Ótimo ouvido! “You mustn't use your phone while driving.”",
          correction: "A frase é **You mustn't use your phone while driving.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Kids under 6 ",
          after: " pay for the bus. It's free for them.",
          options: ["mustn't", "don't have to", "must"],
          correctAnswer: "don't have to",
          hint: HINT,
          explanation: "Isso aí! Gratuito → don't have to. Lição completa! 🎉",
          correction: "Quase! Gratuito → **don't have to**.",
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

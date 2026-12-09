import createLessonScreen from "../../LessonScreen";

// SET 14 (B1-B2), aula 1 (Must (certain: yes)): conclusão lógica positiva.
// Set 14 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "must + verbo = tenho quase certeza que sim (conclusão lógica): He worked all night. He must be tired. (= Ele deve estar cansado.)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He worked all night. He ",
          after: " be tired.",
          options: ["can't", "mustn't", "must"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Conclusão lógica positiva → must be tired.",
          correction: "Quase! Conclusão lógica positiva → **must** be tired.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She has three cars. She ",
          after: " be rich.",
          options: ["must", "can't", "must to"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Muitos carros → must be rich.",
          correction: "Quase! Muitos carros → **must** be rich.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You haven't eaten all day. You must ",
          after: " (be) hungry.",
          answer: "be",
          hint: HINT,
          explanation: "Isso! must + be.",
          correction: "A resposta é **be**. must + be.",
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
            ["He must be tired.", "Ele deve estar cansado."],
            ["It must be expensive.", "Deve ser caro."],
            ["You must be Anna.", "Você deve ser a Anna."],
            ["They must be at home.", "Eles devem estar em casa."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Must de dedução.",
          correction: "Esse par não combina. He must be tired. = Ele deve estar cansado. · It must be expensive. = Deve ser caro. · You must be Anna. = Você deve ser a Anna. · They must be at home. = Eles devem estar em casa..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You must be very proud of your son.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm206S5.mp3"),
          options: [
            "You must be very proud of your daughter.",
            "You must be very proud of your son.",
            "You might be very proud of your son.",
          ],
          correctAnswer: "You must be very proud of your son.",
          hint: "Escute must / might e son / daughter.",
          explanation: "Ótimo ouvido! “You must be very proud of your son.”",
          correction: "A frase é **You must be very proud of your son.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Isso deve ser a chave dele.",
          answer: ["That", "must", "be", "his", "key"],
          bank: ["That", "must", "be", "his", "key", "can't", "to"],
          hint: HINT,
          explanation: "Perfeito! “That must be his key.” Dedução → must be.",
          correction: "O certo é **That must be his key.** Dedução → must be.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Everybody is wearing a coat. It ",
          after: " be cold outside.",
          options: ["mustn't", "can't", "must"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Todos de casaco → must be cold.",
          correction: "Quase! Todos de casaco → **must** be cold.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The phone is ringing. It must ",
          after: " (be) my boss.",
          answer: "be",
          hint: HINT,
          explanation: "Isso! must + be.",
          correction: "A resposta é **be**. must + be.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "This restaurant is always full. The food must be good.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm206S9.mp3"),
          options: [
            "This restaurant is always empty. The food can't be good.",
            "This restaurant is always full. The food must be good.",
            "This restaurant is always full. The food might be good.",
          ],
          correctAnswer: "This restaurant is always full. The food must be good.",
          hint: "Escute full / empty e must / might.",
          explanation: "Ótimo ouvido! “This restaurant is always full. The food must be good.”",
          correction: "A frase é **This restaurant is always full. The food must be good.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You've just come back from Florida. You ",
          after: " be very relaxed!",
          options: ["must", "can't", "mustn't"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Voltou de férias → must be relaxed. Lição completa! 🎉",
          correction: "Quase! Voltou de férias → **must** be relaxed.",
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

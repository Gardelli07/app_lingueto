import createLessonScreen from "../../LessonScreen";

// Passive in other tenses & have something done (B1-B2), aula 3 (Future & modal passive): will be / can be / must be + particípio.
// Set 21 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Futuro e modais na passiva**: will be / can be / must be / should be + particípio: The results will be announced tomorrow. This must be done today.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The results ",
          after: " announced tomorrow.",
          options: ["will", "will be", "are be"],
          correctAnswer: "will be",
          hint: HINT,
          explanation: "Isso aí! Futuro → will be announced.",
          correction: "Quase! Futuro → **will be** announced.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This form ",
          after: " be signed by a parent.",
          options: ["must to", "has", "must"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Obrigação → must be signed.",
          correction: "Quase! Obrigação → **must** be signed.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Tickets can be ",
          after: " (buy) online.",
          answer: "bought",
          hint: HINT,
          explanation: "Isso! can be + bought.",
          correction: "A resposta é **bought**. can be + bought.",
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
            ["will be sent", "será enviado"],
            ["can be used", "pode ser usado"],
            ["must be paid", "deve ser pago"],
            ["should be done", "deveria ser feito"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Futuro e modais.",
          correction: "Esse par não combina. will be sent = será enviado · can be used = pode ser usado · must be paid = deve ser pago · should be done = deveria ser feito.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The package will be delivered on Monday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm255S5.mp3"),
          options: [
            "The package was delivered on Monday.",
            "The package will be delivered on Sunday.",
            "The package will be delivered on Monday.",
          ],
          correctAnswer: "The package will be delivered on Monday.",
          hint: "Escute will be / was e Monday / Sunday.",
          explanation: "Ótimo ouvido! “The package will be delivered on Monday.”",
          correction: "A frase é **The package will be delivered on Monday.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O quarto deve ser limpo antes do meio-dia.",
          answer: ["The", "room", "must", "be", "cleaned", "before", "noon"],
          bank: [
            "The",
            "room",
            "must",
            "be",
            "cleaned",
            "before",
            "noon",
            "clean",
            "is",
          ],
          hint: HINT,
          explanation: "Perfeito! “The room must be cleaned before noon.” must be + particípio.",
          correction: "O certo é **The room must be cleaned before noon.** must be + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Phones ",
          after: " be turned off during the show.",
          options: ["should", "are", "should to"],
          correctAnswer: "should",
          hint: HINT,
          explanation: "Isso aí! Conselho/regra → should be.",
          correction: "Quase! Conselho/regra → **should** be.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The new park will be ",
          after: " (open) next year.",
          answer: "opened",
          hint: HINT,
          explanation: "Isso! will be + opened.",
          correction: "A resposta é **opened**. will be + opened.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "This medicine shouldn't be taken with alcohol.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm255S9.mp3"),
          options: [
            "This medicine should be taken with food.",
            "This medicine shouldn't be taken with alcohol.",
            "This medicine can't be taken with alcohol.",
          ],
          correctAnswer: "This medicine shouldn't be taken with alcohol.",
          hint: "Escute shouldn't / should / can't e o final.",
          explanation: "Ótimo ouvido! “This medicine shouldn't be taken with alcohol.”",
          correction: "A frase é **This medicine shouldn't be taken with alcohol.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The winners ",
          after: " contacted by email.",
          options: ["will", "will be", "be will"],
          correctAnswer: "will be",
          hint: HINT,
          explanation: "Isso aí! Futuro → will be. Lição completa! 🎉",
          correction: "Quase! Futuro → **will be**.",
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

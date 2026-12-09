import createLessonScreen from "../../LessonScreen";

// SET 18 (B1-B2), aula 5 (Could have / might have): variações.
// Set 18 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**No resultado também**: could have (teria podido) e might have (talvez tivesse): If we'd left earlier, we might have caught the train.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If we'd left earlier, we ",
          after: " caught the train. (talvez)",
          options: ["might", "may", "might have"],
          correctAnswer: "might have",
          hint: HINT,
          explanation: "Isso aí! Talvez → might have caught.",
          correction: "Quase! Talvez → **might have** caught.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you had asked, I ",
          after: " helped you. (eu teria sido capaz)",
          options: ["could have", "can have", "could"],
          correctAnswer: "could have",
          hint: HINT,
          explanation: "Isso aí! Capacidade → could have helped.",
          correction: "Quase! Capacidade → **could have** helped.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If she had trained harder, she might have ",
          after: " (win).",
          answer: "won",
          hint: HINT,
          explanation: "Isso! might have + won.",
          correction: "A resposta é **won**. might have + won.",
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
            ["would have", "teria"],
            ["could have", "teria podido"],
            ["might have", "talvez tivesse"],
            ["wouldn't have", "não teria"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Would, could, might have.",
          correction: "Esse par não combina. would have = teria · could have = teria podido · might have = talvez tivesse · wouldn't have = não teria.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If he had tried, he could have done it.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm237S5.mp3"),
          options: [
            "If he had tried, he would have done it.",
            "If he had tried, he could have done it.",
            "If he had tried, he could have won it.",
          ],
          correctAnswer: "If he had tried, he could have done it.",
          hint: "Escute could / would e done / won.",
          explanation: "Ótimo ouvido! “If he had tried, he could have done it.”",
          correction: "A frase é **If he had tried, he could have done it.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eles tivessem ligado, nós poderíamos ter ajudado.",
          answer: ["If", "they", "had", "called,", "we", "could", "have", "helped"],
          bank: [
            "If",
            "they",
            "had",
            "called,",
            "we",
            "could",
            "have",
            "helped",
            "can",
            "would",
          ],
          hint: HINT,
          explanation: "Perfeito! “If they had called, we could have helped.” if + had…, could have…",
          correction: "O certo é **If they had called, we could have helped.** if + had…, could have…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If it hadn't rained, more people ",
          after: " come. (talvez)",
          options: ["will", "might", "might have"],
          correctAnswer: "might have",
          hint: HINT,
          explanation: "Isso aí! Talvez → might have come.",
          correction: "Quase! Talvez → **might have** come.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I had had a car, I could have ",
          after: " (drive) you home.",
          answer: "driven",
          hint: HINT,
          explanation: "Isso! could have + driven.",
          correction: "A resposta é **driven**. could have + driven.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If we had known earlier, we might have changed our plans.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm237S9.mp3"),
          options: [
            "If we had known earlier, we might have changed our plans.",
            "If we had known earlier, we would have changed our plans.",
            "If we had known later, we might have changed our plans.",
          ],
          correctAnswer: "If we had known earlier, we might have changed our plans.",
          hint: "Escute might / would e earlier / later.",
          explanation: "Ótimo ouvido! “If we had known earlier, we might have changed our plans.”",
          correction: "A frase é **If we had known earlier, we might have changed our plans.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I had seen the sign, I ",
          after: " stopped.",
          options: ["can", "could have", "could"],
          correctAnswer: "could have",
          hint: HINT,
          explanation: "Isso aí! → could have stopped. Lição completa! 🎉",
          correction: "Quase! → **could have** stopped.",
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

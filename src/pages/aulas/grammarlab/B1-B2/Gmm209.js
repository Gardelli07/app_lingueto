import createLessonScreen from "../../LessonScreen";

// SET 14 (B1-B2), aula 4 (Must, might or can't?): graus de certeza.
// Set 14 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Graus de certeza**: must (certeza que sim) · might / may / could (talvez) · can't (certeza que não).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The lights are on. Someone ",
          after: " be at home.",
          options: ["must", "can't", "might not"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Luzes acesas → certeza → must.",
          correction: "Quase! Luzes acesas → certeza → **must**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm not sure who's at the door. It ",
          after: " be the postman.",
          options: ["must", "might", "can't"],
          correctAnswer: "might",
          hint: HINT,
          explanation: "Isso aí! Não tenho certeza → might.",
          correction: "Quase! Não tenho certeza → **might**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That ",
          after: " be Paul. Paul is in Japan this week.",
          options: ["must", "might", "can't"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Impossível → can't.",
          correction: "Quase! Impossível → **can't**.",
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
            ["must", "certeza que sim"],
            ["might", "talvez"],
            ["can't", "certeza que não"],
            ["may not", "talvez não"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Graus de certeza.",
          correction: "Esse par não combina. must = certeza que sim · might = talvez · can't = certeza que não · may not = talvez não.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It might be him, but I'm not sure.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm209S5.mp3"),
          options: [
            "It might be him, but I'm not sure.",
            "It must be him, I'm sure.",
            "It can't be him, I'm sure.",
          ],
          correctAnswer: "It might be him, but I'm not sure.",
          hint: "Escute o grau de certeza.",
          explanation: "Ótimo ouvido! “It might be him, but I'm not sure.”",
          correction: "A frase é **It might be him, but I'm not sure.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Deve ser o carro novo dela.",
          answer: ["It", "must", "be", "her", "new", "car"],
          bank: ["It", "must", "be", "her", "new", "car", "can't", "might"],
          hint: HINT,
          explanation: "Perfeito! “It must be her new car.” Certeza → must.",
          correction: "O certo é **It must be her new car.** Certeza → must.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She speaks perfect French. She must ",
          after: " (be) French — or she lived in France.",
          answer: "be",
          hint: HINT,
          explanation: "Isso! must + be.",
          correction: "A resposta é **be**. must + be.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He's smiling. The news ",
          after: " be bad.",
          options: ["must", "might", "can't"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Está sorrindo → certeza que não → can't.",
          correction: "Quase! Está sorrindo → certeza que não → **can't**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You can't be hungry. You've just had lunch.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm209S9.mp3"),
          options: [
            "You must be hungry. You haven't had lunch.",
            "You can't be hungry. You've just had lunch.",
            "You might be hungry. You've just had lunch.",
          ],
          correctAnswer: "You can't be hungry. You've just had lunch.",
          hint: "Escute can't / must / might e have / haven't.",
          explanation: "Ótimo ouvido! “You can't be hungry. You've just had lunch.”",
          correction: "A frase é **You can't be hungry. You've just had lunch.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I don't know where my keys are. They ",
          after: " be in the car.",
          options: ["must", "can't", "could"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! Talvez → could be. Lição completa! 🎉",
          correction: "Quase! Talvez → **could** be.",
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

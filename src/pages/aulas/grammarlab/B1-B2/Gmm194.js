import createLessonScreen from "../../LessonScreen";

// Ability & permission (B1-B2), aula 3 (Be able to): outros tempos verbais.
// Set 12 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**be able to + verbo**: para os tempos que can não tem (futuro, present perfect, infinitivo): I'll be able to, I've been able to, I'd like to be able to.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll ",
          after: " to help you tomorrow.",
          options: ["can", "could", "be able"],
          correctAnswer: "be able",
          hint: HINT,
          explanation: "Isso aí! Futuro → will be able to.",
          correction: "Quase! Futuro → will **be able** to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She hasn't ",
          after: " to sleep well recently.",
          options: ["could", "been able", "can"],
          correctAnswer: "been able",
          hint: HINT,
          explanation: "Isso aí! Present perfect → hasn't been able to.",
          correction: "Quase! Present perfect → hasn't **been able** to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'd love to be able ",
          after: " (to) speak Japanese.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! be able to + verbo.",
          correction: "A resposta é **to**. be able to + verbo.",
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
            ["will be able to", "vai conseguir"],
            ["have been able to", "tem conseguido"],
            ["to be able to", "conseguir (infinitivo)"],
            ["wasn't able to", "não conseguiu"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Formas de be able to.",
          correction: "Esse par não combina. will be able to = vai conseguir · have been able to = tem conseguido · to be able to = conseguir (infinitivo) · wasn't able to = não conseguiu.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I won't be able to come to the party.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm194S5.mp3"),
          options: [
            "I won't be able to come to the party.",
            "I wasn't able to come to the party.",
            "I won't be able to go to the party.",
          ],
          correctAnswer: "I won't be able to come to the party.",
          hint: "Escute won't / wasn't e come / go.",
          explanation: "Ótimo ouvido! “I won't be able to come to the party.”",
          correction: "A frase é **I won't be able to come to the party.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você vai conseguir terminar hoje?",
          answer: ["Will", "you", "be", "able", "to", "finish", "today"],
          bank: [
            "Will",
            "you",
            "be",
            "able",
            "to",
            "finish",
            "today",
            "can",
            "could",
          ],
          hint: HINT,
          explanation: "Perfeito! “Will you be able to finish today?” Futuro → will be able to.",
          correction: "O certo é **Will you be able to finish today?** Futuro → will be able to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I want ",
          after: " to dance salsa.",
          options: ["to can", "can", "to be able"],
          correctAnswer: "to be able",
          hint: HINT,
          explanation: "Isso aí! Infinitivo → to be able to.",
          correction: "Quase! Infinitivo → **to be able** to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He has never been ",
          after: " (able) to cook.",
          answer: "able",
          hint: HINT,
          explanation: "Isso! never been able to.",
          correction: "A resposta é **able**. never been able to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Have you been able to contact her?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm194S9.mp3"),
          options: [
            "Have you been able to contact him?",
            "Have you been able to contact her?",
            "Were you able to contact her?",
          ],
          correctAnswer: "Have you been able to contact her?",
          hint: "Escute Have you been / Were you e her / him.",
          explanation: "Ótimo ouvido! “Have you been able to contact her?”",
          correction: "A frase é **Have you been able to contact her?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I save money, I ",
          after: " buy a car next year.",
          options: ["'ll be able to", "can be able to", "could to"],
          correctAnswer: "'ll be able to",
          hint: HINT,
          explanation: "Isso aí! Futuro → 'll be able to. Lição completa! 🎉",
          correction: "Quase! Futuro → **'ll be able to**.",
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

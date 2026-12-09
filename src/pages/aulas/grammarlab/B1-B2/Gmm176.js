import createLessonScreen from "../../LessonScreen";

// Narrative tenses (B1-B2), aula 4 (Going back in time): past perfect para o antes.
// Set 9 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Para voltar no tempo e contar algo que aconteceu antes, use o past perfect: She realized she had forgotten her phone.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She realized she ",
          after: " her phone at home.",
          options: ["forgot", "had forgotten", "was forgetting"],
          correctAnswer: "had forgotten",
          hint: HINT,
          explanation: "Isso aí! Esqueceu antes → had forgotten.",
          correction: "Quase! Esqueceu antes → **had forgotten**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I felt sick because I ",
          after: " too much.",
          options: ["was eating", "ate", "had eaten"],
          correctAnswer: "had eaten",
          hint: HINT,
          explanation: "Isso aí! Comeu antes → had eaten.",
          correction: "Quase! Comeu antes → **had eaten**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "When I got home, I saw that someone had ",
          after: " (break) the window.",
          answer: "broken",
          hint: HINT,
          explanation: "Isso! break → broke → broken.",
          correction: "A resposta é **broken**. break → broke → broken.",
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
            ["had forgotten", "tinha esquecido"],
            ["had broken", "tinha quebrado"],
            ["had stolen", "tinha roubado"],
            ["had told", "tinha contado"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Voltando no tempo.",
          correction: "Esse par não combina. had forgotten = tinha esquecido · had broken = tinha quebrado · had stolen = tinha roubado · had told = tinha contado.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He told me that he had met her years before.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm176S5.mp3"),
          options: [
            "He told me that he had met her years before.",
            "He told me that he met her years later.",
            "He told me that he had met her days before.",
          ],
          correctAnswer: "He told me that he had met her years before.",
          hint: "Escute had met e years ou days.",
          explanation: "Ótimo ouvido! “He told me that he had met her years before.”",
          correction: "A frase é **He told me that he had met her years before.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela percebeu que tinha perdido o ônibus.",
          answer: ["She", "realized", "she", "had", "missed", "the", "bus"],
          bank: [
            "She",
            "realized",
            "she",
            "had",
            "missed",
            "the",
            "bus",
            "has",
            "miss",
          ],
          hint: HINT,
          explanation: "Perfeito! “She realized she had missed the bus.” Antes → had missed.",
          correction: "O certo é **She realized she had missed the bus.** Antes → had missed.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The house was empty. Everybody ",
          after: ".",
          options: ["was going", "had gone", "goes"],
          correctAnswer: "had gone",
          hint: HINT,
          explanation: "Isso aí! Já tinham ido → had gone.",
          correction: "Quase! Já tinham ido → **had gone**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I didn't know the film because I hadn't ",
          after: " (see) it.",
          answer: "seen",
          hint: HINT,
          explanation: "Isso! hadn't + seen.",
          correction: "A resposta é **seen**. hadn't + seen.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We found out that the shop had closed.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm176S9.mp3"),
          options: [
            "We found out that the shop had closed.",
            "We found out that the shop has closed.",
            "We found out that the shop had moved.",
          ],
          correctAnswer: "We found out that the shop had closed.",
          hint: "Escute had ou has, e closed ou moved.",
          explanation: "Ótimo ouvido! “We found out that the shop had closed.”",
          correction: "A frase é **We found out that the shop had closed.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I recognized her immediately. We ",
          after: " at school together.",
          options: ["were", "are", "had been"],
          correctAnswer: "had been",
          hint: HINT,
          explanation: "Isso aí! Antes, na escola → had been. Lição completa! 🎉",
          correction: "Quase! Antes, na escola → **had been**.",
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

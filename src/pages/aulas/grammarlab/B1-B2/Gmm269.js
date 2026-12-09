import createLessonScreen from "../../LessonScreen";

// Reported questions & commands (B1-B2), aula 4 (Negative commands): told + pessoa + not to.
// Set 23 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Ordem negativa**: told + pessoa + not to + verbo: “Don't worry.” → She told me not to worry.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Don't worry.” → She told me ",
          after: " worry.",
          options: ["don't", "to not", "not to"],
          correctAnswer: "not to",
          hint: HINT,
          explanation: "Isso aí! Negativa → not to.",
          correction: "Quase! Negativa → **not to**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Don't touch it!” → He told the kids not ",
          after: " it.",
          options: ["to touch", "touch", "touching"],
          correctAnswer: "to touch",
          hint: HINT,
          explanation: "Isso aí! not to touch.",
          correction: "Quase! not **to touch**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Don't be late.” → My boss told me ",
          after: " to be late.",
          answer: "not",
          hint: HINT,
          explanation: "Isso! not to.",
          correction: "A resposta é **not**. not to.",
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
            ["“Don't run!”", "He told us not to run."],
            ["“Don't smoke.”", "He told me not to smoke."],
            ["“Don't forget.”", "She told me not to forget."],
            ["“Don't tell anyone.”", "She told me not to tell anyone."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the direct speech, then the reported speech.",
          hint: HINT,
          explanation: "Mandou bem! Ordens negativas.",
          correction: "Esse par não combina. “Don't run!” = He told us not to run. · “Don't smoke.” = He told me not to smoke. · “Don't forget.” = She told me not to forget. · “Don't tell anyone.” = She told me not to tell anyone..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The lifeguard told us not to swim after six.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm269S5.mp3"),
          options: [
            "The lifeguard told us not to swim after six.",
            "The lifeguard told us to swim after six.",
            "The lifeguard told us not to swim after five.",
          ],
          correctAnswer: "The lifeguard told us not to swim after six.",
          hint: "Escute not to / to e six / five.",
          explanation: "Ótimo ouvido! “The lifeguard told us not to swim after six.”",
          correction: "A frase é **The lifeguard told us not to swim after six.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele me disse para não esperar.",
          answer: ["He", "told", "me", "not", "to", "wait"],
          bank: ["He", "told", "me", "not", "to", "wait", "don't", "said"],
          hint: HINT,
          explanation: "Perfeito! “He told me not to wait.” told + pessoa + not to.",
          correction: "O certo é **He told me not to wait.** told + pessoa + not to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The doctor told him ",
          after: " eat too much sugar.",
          options: ["don't", "to not", "not to"],
          correctAnswer: "not to",
          hint: HINT,
          explanation: "Isso aí! → not to.",
          correction: "Quase! → **not to**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Don't feed the alligators!” → The sign told us not to ",
          after: " the alligators.",
          answer: "feed",
          hint: HINT,
          explanation: "Isso! not to + feed.",
          correction: "A resposta é **feed**. not to + feed.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She asked me not to tell her parents.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm269S9.mp3"),
          options: [
            "She asked me to tell her parents.",
            "She asked me not to tell her parents.",
            "She asked me not to tell her friends.",
          ],
          correctAnswer: "She asked me not to tell her parents.",
          hint: "Escute not to / to e parents / friends.",
          explanation: "Ótimo ouvido! “She asked me not to tell her parents.”",
          correction: "A frase é **She asked me not to tell her parents.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Mom told us not ",
          after: " the door to strangers.",
          options: ["open", "to open", "opening"],
          correctAnswer: "to open",
          hint: HINT,
          explanation: "Isso aí! not to open. Lição completa! 🎉",
          correction: "Quase! not **to open**.",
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

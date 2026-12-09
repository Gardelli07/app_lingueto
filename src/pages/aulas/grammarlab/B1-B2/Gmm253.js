import createLessonScreen from "../../LessonScreen";

// Passive in other tenses & have something done (B1-B2), aula 1 (Present continuous passive): is being + particípio.
// Set 21 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Passiva no present continuous**: am / is / are being + particípio = está sendo feito agora: The road is being repaired.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The road ",
          after: " repaired. Use another street.",
          options: ["is been", "being", "is being"],
          correctAnswer: "is being",
          hint: HINT,
          explanation: "Isso aí! Agora → is being repaired.",
          correction: "Quase! Agora → **is being** repaired.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The rooms ",
          after: " cleaned right now.",
          options: ["are being", "is being", "are been"],
          correctAnswer: "are being",
          hint: HINT,
          explanation: "Isso aí! Plural → are being.",
          correction: "Quase! Plural → **are being**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "My car is being ",
          after: " (wash) at the moment.",
          answer: "washed",
          hint: HINT,
          explanation: "Isso! is being + washed.",
          correction: "A resposta é **washed**. is being + washed.",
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
            ["is being built", "está sendo construído"],
            ["are being cleaned", "estão sendo limpos"],
            ["is being served", "está sendo servido"],
            ["am being followed", "estou sendo seguido"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Passiva contínua.",
          correction: "Esse par não combina. is being built = está sendo construído · are being cleaned = estão sendo limpos · is being served = está sendo servido · am being followed = estou sendo seguido.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "A new hotel is being built near the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm253S5.mp3"),
          options: [
            "A new hotel is being built near the beach.",
            "A new hotel has been built near the beach.",
            "A new mall is being built near the beach.",
          ],
          correctAnswer: "A new hotel is being built near the beach.",
          hint: "Escute is being / has been e hotel / mall.",
          explanation: "Ótimo ouvido! “A new hotel is being built near the beach.”",
          correction: "A frase é **A new hotel is being built near the beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você está sendo atendido?",
          answer: ["Are", "you", "being", "served"],
          bank: ["Are", "you", "being", "served", "Is", "serving"],
          hint: HINT,
          explanation: "Perfeito! “Are you being served?” Are you being + particípio?",
          correction: "O certo é **Are you being served?** Are you being + particípio?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I think we ",
          after: " followed. Look behind us!",
          options: ["are been", "is being", "are being"],
          correctAnswer: "are being",
          hint: HINT,
          explanation: "Isso aí! We → are being.",
          correction: "Quase! We → **are being**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Lunch is ",
          after: " served in the main hall right now. (verbo be na forma -ing)",
          answer: "being",
          hint: HINT,
          explanation: "Isso! is being served.",
          correction: "A resposta é **being**. is being served.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The patient is being examined by the doctor.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm253S9.mp3"),
          options: [
            "The patient was examined by the doctor.",
            "The patient is being examined by the doctor.",
            "The patient is being examined by the nurse.",
          ],
          correctAnswer: "The patient is being examined by the doctor.",
          hint: "Escute is being / was e doctor / nurse.",
          explanation: "Ótimo ouvido! “The patient is being examined by the doctor.”",
          correction: "A frase é **The patient is being examined by the doctor.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The bridge is closed because it ",
          after: " painted.",
          options: ["is being", "being", "has being"],
          correctAnswer: "is being",
          hint: HINT,
          explanation: "Isso aí! → is being painted. Lição completa! 🎉",
          correction: "Quase! → **is being** painted.",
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

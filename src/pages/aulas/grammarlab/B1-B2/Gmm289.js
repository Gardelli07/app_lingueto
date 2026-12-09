import createLessonScreen from "../../LessonScreen";

// Gerunds & infinitives (B1-B2), aula 5 (Both, same meaning): like, love, start, begin.
// Set 26 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "like, love, hate, prefer, start, begin, continue aceitam -ing ou to com o mesmo sentido: It started raining / to rain. Mas would like = só to.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It started ",
          after: " — let's go inside.",
          options: ["rain", "raining", "rained"],
          correctAnswer: "raining",
          hint: HINT,
          explanation: "Isso aí! start + raining (ou to rain).",
          correction: "Quase! start + **raining** (ou to rain).",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I love ",
          after: " on the beach.",
          options: ["to walk", "walked", "walks"],
          correctAnswer: "to walk",
          hint: HINT,
          explanation: "Isso aí! love + to walk (ou walking).",
          correction: "Quase! love + **to walk** (ou walking).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She began ",
          after: " (cry).",
          answer: "crying",
          instruction: "Type the -ing form.",
          hint: HINT,
          explanation: "Isso! began + crying.",
          correction: "A resposta é **crying**. began + crying.",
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
            ["I like swimming.", "= I like to swim."],
            ["It began raining.", "= It began to rain."],
            ["I hate waiting.", "= I hate to wait."],
            ["I'd like to go.", "só com to"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its meaning.",
          hint: HINT,
          explanation: "Mandou bem! Mesmo sentido.",
          correction: "Esse par não combina. I like swimming. = = I like to swim. · It began raining. = = It began to rain. · I hate waiting. = = I hate to wait. · I'd like to go. = só com to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I prefer travelling by car.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm289S5.mp3"),
          options: [
            "I prefer travelling by plane.",
            "I prefer travel by car.",
            "I prefer travelling by car.",
          ],
          correctAnswer: "I prefer travelling by car.",
          hint: "Escute car / plane e travelling / travel.",
          explanation: "Ótimo ouvido! “I prefer travelling by car.”",
          correction: "A frase é **I prefer travelling by car.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu odeio acordar cedo.",
          answer: ["I", "hate", "getting", "up", "early"],
          bank: ["I", "hate", "getting", "up", "early", "get", "got"],
          hint: HINT,
          explanation: "Perfeito! “I hate getting up early.” hate + -ing.",
          correction: "O certo é **I hate getting up early.** hate + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'd like ",
          after: " a table for two, please.",
          options: ["booking", "to book", "book"],
          correctAnswer: "to book",
          hint: HINT,
          explanation: "Isso aí! would like → só to.",
          correction: "Quase! would like → só to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The band continued ",
          after: " (play) in the rain.",
          answer: "playing",
          instruction: "Type the -ing form.",
          hint: HINT,
          explanation: "Isso! continue + playing.",
          correction: "A resposta é **playing**. continue + playing.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "When did you start learning English?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm289S9.mp3"),
          options: [
            "When did you start learning English?",
            "When did you start teaching English?",
            "When did you stop learning English?",
          ],
          correctAnswer: "When did you start learning English?",
          hint: "Escute learning / teaching e start / stop.",
          explanation: "Ótimo ouvido! “When did you start learning English?”",
          correction: "A frase é **When did you start learning English?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My kids love ",
          after: " the dolphins at the aquarium.",
          options: ["watched", "watch", "watching"],
          correctAnswer: "watching",
          hint: HINT,
          explanation: "Isso aí! love + watching (ou to watch). Lição completa! 🎉",
          correction: "Quase! love + **watching** (ou to watch).",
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

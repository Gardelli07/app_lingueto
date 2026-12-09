import createLessonScreen from "../../LessonScreen";

// Gerunds & infinitives (B1-B2), aula 3 (Preposition + -ing): interested in, good at, before, after.
// Set 26 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Depois de preposição (in, at, of, about, before, after, without) o verbo vai com -ing: She's good at drawing. Before leaving, lock the door.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's good at ",
          after: ".",
          options: ["drawing", "draw", "to draw"],
          correctAnswer: "drawing",
          hint: HINT,
          explanation: "Isso aí! at + -ing.",
          correction: "Quase! at + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm interested in ",
          after: " to Florida.",
          options: ["to move", "moving", "move"],
          correctAnswer: "moving",
          hint: HINT,
          explanation: "Isso aí! in + -ing.",
          correction: "Quase! in + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Before ",
          after: " (leave), turn off the lights.",
          answer: "leaving",
          hint: HINT,
          explanation: "Isso! before + leaving.",
          correction: "A resposta é **leaving**. before + leaving.",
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
            ["good at", "bom em"],
            ["interested in", "interessado em"],
            ["tired of", "cansado de"],
            ["thinking about", "pensando em"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Preposição + -ing.",
          correction: "Esse par não combina. good at = bom em · interested in = interessado em · tired of = cansado de · thinking about = pensando em.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'm thinking about buying a new car.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm287S5.mp3"),
          options: [
            "I'm thinking to buy a new car.",
            "I'm thinking about selling my car.",
            "I'm thinking about buying a new car.",
          ],
          correctAnswer: "I'm thinking about buying a new car.",
          hint: "Escute about buying / to buy e buying / selling.",
          explanation: "Ótimo ouvido! “I'm thinking about buying a new car.”",
          correction: "A frase é **I'm thinking about buying a new car.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele saiu sem dizer tchau.",
          answer: ["He", "left", "without", "saying", "goodbye"],
          bank: ["He", "left", "without", "saying", "goodbye", "say", "to say"],
          hint: HINT,
          explanation: "Perfeito! “He left without saying goodbye.” without + -ing.",
          correction: "O certo é **He left without saying goodbye.** without + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "After ",
          after: " lunch, we went to the beach.",
          options: ["have", "having", "to have"],
          correctAnswer: "having",
          hint: HINT,
          explanation: "Isso aí! after + -ing.",
          correction: "Quase! after + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'm tired of ",
          after: " (wait) for the bus.",
          answer: "waiting",
          hint: HINT,
          explanation: "Isso! of + waiting.",
          correction: "A resposta é **waiting**. of + waiting.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Thank you for helping me with my bags.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm287S9.mp3"),
          options: [
            "Thank you for helping me with my bags.",
            "Thank you for help me with my bags.",
            "Thank you for helping me with my homework.",
          ],
          correctAnswer: "Thank you for helping me with my bags.",
          hint: "Escute helping / help e bags / homework.",
          explanation: "Ótimo ouvido! “Thank you for helping me with my bags.”",
          correction: "A frase é **Thank you for helping me with my bags.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Are you afraid of ",
          after: "?",
          options: ["fly", "to flying", "flying"],
          correctAnswer: "flying",
          hint: HINT,
          explanation: "Isso aí! of + -ing. Lição completa! 🎉",
          correction: "Quase! of + -ing.",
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

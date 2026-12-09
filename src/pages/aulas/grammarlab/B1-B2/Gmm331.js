import createLessonScreen from "../../LessonScreen";

// Linking words & connectors (B1-B2), aula 5 (Purpose): to, in order to, so that.
// Set 32 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Finalidade**: to / in order to + verbo (I went to buy milk) · so that + sujeito + can/could/would: I left early so that I wouldn't be late.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I left early ",
          after: " I wouldn't be late.",
          options: ["to", "for", "so that"],
          correctAnswer: "so that",
          hint: HINT,
          explanation: "Isso aí! + sujeito → so that.",
          correction: "Quase! + sujeito → **so that**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I went to the store ",
          after: " buy milk.",
          options: ["to", "for", "so that"],
          correctAnswer: "to",
          hint: HINT,
          explanation: "Isso aí! + verbo → to.",
          correction: "Quase! + verbo → **to**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She studies hard in order ",
          after: " get a scholarship.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! in order to.",
          correction: "A resposta é **to**. in order to.",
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
            ["to buy", "para comprar"],
            ["in order to", "a fim de"],
            ["so that I can", "para que eu possa"],
            ["so as not to", "para não"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Finalidade.",
          correction: "Esse par não combina. to buy = para comprar · in order to = a fim de · so that I can = para que eu possa · so as not to = para não.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I saved money so that I could travel to Florida.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm331S5.mp3"),
          options: [
            "I saved money to travel to Florida.",
            "I saved money so that I could travel to Texas.",
            "I saved money so that I could travel to Florida.",
          ],
          correctAnswer: "I saved money so that I could travel to Florida.",
          hint: "Escute so that / to e Florida / Texas.",
          explanation: "Ótimo ouvido! “I saved money so that I could travel to Florida.”",
          correction: "A frase é **I saved money so that I could travel to Florida.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu acordei cedo para ver o nascer do sol.",
          answer: ["I", "got", "up", "early", "to", "see", "the", "sunrise"],
          bank: [
            "I",
            "got",
            "up",
            "early",
            "to",
            "see",
            "the",
            "sunrise",
            "for",
            "seeing",
          ],
          hint: HINT,
          explanation: "Perfeito! “I got up early to see the sunrise.” to + verbo.",
          correction: "O certo é **I got up early to see the sunrise.** to + verbo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Speak slowly ",
          after: " everyone can understand.",
          options: ["to", "so that", "in order"],
          correctAnswer: "so that",
          hint: HINT,
          explanation: "Isso aí! + sujeito → so that.",
          correction: "Quase! + sujeito → **so that**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We took a taxi so that we ",
          after: " (would) not miss the flight.",
          answer: "would",
          instruction: "Type the modal verb.",
          hint: HINT,
          explanation: "Isso! so that we would not.",
          correction: "A resposta é **would**. so that we would not.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He's learning English in order to get a better job.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm331S9.mp3"),
          options: [
            "He's learning English in order to get a better job.",
            "He's learning English so that he gets a better job.",
            "He's learning Spanish in order to get a better job.",
          ],
          correctAnswer: "He's learning English in order to get a better job.",
          hint: "Escute in order to / so that e English / Spanish.",
          explanation: "Ótimo ouvido! “He's learning English in order to get a better job.”",
          correction: "A frase é **He's learning English in order to get a better job.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm calling ",
          after: " ask about the reservation.",
          options: ["for", "to", "so that"],
          correctAnswer: "to",
          hint: HINT,
          explanation: "Isso aí! + verbo → to. Lição completa! 🎉",
          correction: "Quase! + verbo → **to**.",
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

import createLessonScreen from "../../LessonScreen";

// Reported speech: statements (B1-B2), aula 1 (Say or tell?): said (that) × told + pessoa.
// Set 22 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**say não tem pessoa logo depois**: She said (that) she was busy. tell sempre tem pessoa: She told me (that) she was busy. Errado: ~~said me~~.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She ",
          after: " me she was busy.",
          options: ["told", "said", "say"],
          correctAnswer: "told",
          hint: HINT,
          explanation: "Isso aí! Com pessoa (me) → told.",
          correction: "Quase! Com pessoa (me) → **told**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " that he was tired.",
          options: ["told", "said", "tell"],
          correctAnswer: "said",
          hint: HINT,
          explanation: "Isso aí! Sem pessoa → said.",
          correction: "Quase! Sem pessoa → **said**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They ",
          after: " us they were leaving. (passado de tell)",
          answer: "told",
          hint: HINT,
          explanation: "Isso! told us.",
          correction: "A resposta é **told**. told us.",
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
            ["She said", "that she was hungry."],
            ["She told me", "that she was tired."],
            ["He said", "goodbye."],
            ["He told", "a joke."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Say × tell.",
          correction: "Esse par não combina. She said = that she was hungry. · She told me = that she was tired. · He said = goodbye. · He told = a joke..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He told me he was moving to Florida.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm260S5.mp3"),
          options: [
            "He said he was moving to Florida.",
            "He told me he was moving to Florida.",
            "He told me he was moving to Texas.",
          ],
          correctAnswer: "He told me he was moving to Florida.",
          hint: "Escute told me / said e Florida / Texas.",
          explanation: "Ótimo ouvido! “He told me he was moving to Florida.”",
          correction: "A frase é **He told me he was moving to Florida.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela me disse que estava atrasada.",
          answer: ["She", "told", "me", "that", "she", "was", "late"],
          bank: ["She", "told", "me", "that", "she", "was", "late", "said", "is"],
          hint: HINT,
          explanation: "Perfeito! “She told me that she was late.” told + pessoa.",
          correction: "O certo é **She told me that she was late.** told + pessoa.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What did he ",
          after: " to you?",
          options: ["tell", "told", "say"],
          correctAnswer: "say",
          hint: HINT,
          explanation: "Isso aí! say to you → say.",
          correction: "Quase! **say** to you → say.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I ",
          after: " that I didn't agree. (passado de say)",
          answer: "said",
          hint: HINT,
          explanation: "Isso! said.",
          correction: "A resposta é **said**. said.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She said she didn't like the hotel.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm260S9.mp3"),
          options: [
            "She said she didn't like the hotel.",
            "She told me she didn't like the hotel.",
            "She said she didn't like the food.",
          ],
          correctAnswer: "She said she didn't like the hotel.",
          hint: "Escute said / told me e hotel / food.",
          explanation: "Ótimo ouvido! “She said she didn't like the hotel.”",
          correction: "A frase é **She said she didn't like the hotel.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Can you ",
          after: " me the time, please?",
          options: ["say", "said", "tell"],
          correctAnswer: "tell",
          hint: HINT,
          explanation: "Isso aí! Pessoa (me) → tell. Lição completa! 🎉",
          correction: "Quase! Pessoa (me) → **tell**.",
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

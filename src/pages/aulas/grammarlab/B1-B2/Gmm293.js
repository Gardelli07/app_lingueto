import createLessonScreen from "../../LessonScreen";

// Verb patterns (B1-B2), aula 2 (Ask, tell, advise + someone + to): pedir / mandar alguém fazer.
// Set 27 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "ask / tell / advise / remind / invite / encourage + pessoa + to + verbo: She asked me to help. The doctor advised him to rest.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She asked me ",
          after: " her with the bags.",
          options: ["help", "helping", "to help"],
          correctAnswer: "to help",
          hint: HINT,
          explanation: "Isso aí! ask + me + to.",
          correction: "Quase! ask + me + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The doctor advised him ",
          after: " more water.",
          options: ["to drink", "drink", "drinking"],
          correctAnswer: "to drink",
          hint: HINT,
          explanation: "Isso aí! advise + him + to.",
          correction: "Quase! advise + him + to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Remind me ",
          after: " (buy) sunscreen.",
          answer: "to buy",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! remind + me + to buy.",
          correction: "A resposta é **to buy**. remind + me + to buy.",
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
            ["ask someone to", "pedir para alguém"],
            ["tell someone to", "mandar alguém"],
            ["advise someone to", "aconselhar alguém a"],
            ["invite someone to", "convidar alguém para"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Verbos + pessoa + to.",
          correction: "Esse par não combina. ask someone to = pedir para alguém · tell someone to = mandar alguém · advise someone to = aconselhar alguém a · invite someone to = convidar alguém para.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They invited us to stay at their beach house.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm293S5.mp3"),
          options: [
            "They invited us to stay at their lake house.",
            "They asked us to stay at their beach house.",
            "They invited us to stay at their beach house.",
          ],
          correctAnswer: "They invited us to stay at their beach house.",
          hint: "Escute beach / lake e invited / asked.",
          explanation: "Ótimo ouvido! “They invited us to stay at their beach house.”",
          correction: "A frase é **They invited us to stay at their beach house.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O professor nos incentivou a falar inglês.",
          answer: ["The", "teacher", "encouraged", "us", "to", "speak", "English"],
          bank: [
            "The",
            "teacher",
            "encouraged",
            "us",
            "to",
            "speak",
            "English",
            "speaking",
            "we",
          ],
          hint: HINT,
          explanation: "Perfeito! “The teacher encouraged us to speak English.” encourage + pessoa + to.",
          correction: "O certo é **The teacher encouraged us to speak English.** encourage + pessoa + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My mom told me ",
          after: " a jacket.",
          options: ["take", "to take", "taking"],
          correctAnswer: "to take",
          hint: HINT,
          explanation: "Isso aí! tell + me + to.",
          correction: "Quase! tell + me + to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The officer asked us ",
          after: " (show) our passports.",
          answer: "to show",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! to show.",
          correction: "A resposta é **to show**. to show.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He advised me not to swim there.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm293S9.mp3"),
          options: [
            "He advised me not to swim there.",
            "He advised me to swim there.",
            "He asked me not to swim there.",
          ],
          correctAnswer: "He advised me not to swim there.",
          hint: "Escute not to / to e advised / asked.",
          explanation: "Ótimo ouvido! “He advised me not to swim there.”",
          correction: "A frase é **He advised me not to swim there.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Can you remind ",
          after: " to call the hotel?",
          options: ["to me", "I", "me"],
          correctAnswer: "me",
          hint: HINT,
          explanation: "Isso aí! remind + me + to. Lição completa! 🎉",
          correction: "Quase! remind + **me** + to.",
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

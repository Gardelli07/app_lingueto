import createLessonScreen from "../../LessonScreen";

// SET 16 (B1-B2), aula 5 (When or if?): certeza × possibilidade.
// Set 16 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "when = vai acontecer com certeza · if = talvez aconteça. Os dois usam presente: When I see him, I'll tell him.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " I get home tonight, I'll call you. (certeza: eu vou chegar)",
          options: ["If", "Unless", "When"],
          correctAnswer: "When",
          hint: HINT,
          explanation: "Isso aí! Certeza → When.",
          correction: "Quase! Certeza → **When**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " I win the lottery, I'll buy a boat. (talvez)",
          options: ["When", "If", "Unless"],
          correctAnswer: "If",
          hint: HINT,
          explanation: "Isso aí! Possibilidade → If.",
          correction: "Quase! Possibilidade → **If**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "When I ",
          after: " (see) him tomorrow, I'll tell him.",
          answer: "see",
          hint: HINT,
          explanation: "Isso! when + presente → see.",
          correction: "A resposta é **see**. when + presente → see.",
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
            ["When I arrive,", "I'll text you."],
            ["If I have time,", "I'll visit you."],
            ["When the film ends,", "we'll have dinner."],
            ["If it's expensive,", "I won't buy it."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! When e if.",
          correction: "Esse par não combina. When I arrive, = I'll text you. · If I have time, = I'll visit you. · When the film ends, = we'll have dinner. · If it's expensive, = I won't buy it..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "When the class finishes, we'll go for a coffee.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm223S5.mp3"),
          options: [
            "When the class finishes, we'll go for a coffee.",
            "If the class finishes, we'll go for a coffee.",
            "When the class finishes, we'll go for a walk.",
          ],
          correctAnswer: "When the class finishes, we'll go for a coffee.",
          hint: "Escute when / if e coffee / walk.",
          explanation: "Ótimo ouvido! “When the class finishes, we'll go for a coffee.”",
          correction: "A frase é **When the class finishes, we'll go for a coffee.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Quando eu terminar, eu te ligo.",
          answer: ["When", "I", "finish,", "I'll", "call", "you"],
          bank: ["When", "I", "finish,", "I'll", "call", "you", "will", "If"],
          hint: HINT,
          explanation: "Perfeito! “When I finish, I'll call you.” when + presente, will.",
          correction: "O certo é **When I finish, I'll call you.** when + presente, will.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll make dinner ",
          after: " I get home. (eu sempre chego)",
          options: ["if", "unless", "when"],
          correctAnswer: "when",
          hint: HINT,
          explanation: "Isso aí! Certeza → when.",
          correction: "Quase! Certeza → **when**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If it ",
          after: " (be) sunny on Saturday, we'll have a picnic.",
          answer: "is",
          hint: HINT,
          explanation: "Isso! if + is.",
          correction: "A resposta é **is**. if + is.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I see a nice jacket, I'll buy it.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm223S9.mp3"),
          options: [
            "When I see a nice jacket, I'll buy it.",
            "If I see a nice jacket, I'll buy it.",
            "If I see a nice jacket, I'll try it.",
          ],
          correctAnswer: "If I see a nice jacket, I'll buy it.",
          hint: "Escute if / when e buy / try.",
          explanation: "Ótimo ouvido! “If I see a nice jacket, I'll buy it.”",
          correction: "A frase é **If I see a nice jacket, I'll buy it.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Call me as soon as you ",
          after: " at the airport.",
          options: ["will arrive", "arrive", "arrived"],
          correctAnswer: "arrive",
          hint: HINT,
          explanation: "Isso aí! as soon as + presente → arrive. Lição completa! 🎉",
          correction: "Quase! as soon as + presente → **arrive**.",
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

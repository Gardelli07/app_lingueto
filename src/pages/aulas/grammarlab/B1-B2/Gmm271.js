import createLessonScreen from "../../LessonScreen";

// Reported questions & commands (B1-B2), aula 6 (Review: all reported speech): afirmações, perguntas e ordens.
// Set 23 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Afirmação**: said / told me (that)… · Pergunta: asked if / asked where + ordem afirmativa · Ordem: told me (not) to…";
const HINT_2 =
  "**Pergunta de sim/não no indireto**: asked if / whether + frase afirmativa (sem do/does/did): “Are you ready?” → She asked if I was ready.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I'm hungry.” → She ",
          after: " she was hungry.",
          options: ["asked", "told", "said"],
          correctAnswer: "said",
          hint: HINT,
          explanation: "Isso aí! Afirmação → said.",
          correction: "Quase! Afirmação → **said**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Are you OK?” → He asked ",
          after: " I was OK.",
          options: ["if", "that", "to"],
          correctAnswer: "if",
          hint: HINT_2,
          explanation: "Isso aí! Pergunta → if.",
          correction: "Quase! Pergunta → **if**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Close the door.” → She told me ",
          after: " the door.",
          options: ["to close", "close", "closing"],
          correctAnswer: "to close",
          hint: "**Ordens**: told / asked + pessoa + to + verbo: “Sit down!” → The teacher told us to sit down.",
          explanation: "Isso aí! Ordem → to close.",
          correction: "Quase! Ordem → **to close**.",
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
            ["Afirmação", "He said he was tired."],
            ["Pergunta sim/não", "He asked if I was tired."],
            ["Pergunta wh-", "He asked why I was tired."],
            ["Ordem", "He told me to rest."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence type, then its example.",
          hint: HINT,
          explanation: "Mandou bem! Tipos de discurso indireto.",
          correction: "Esse par não combina. Afirmação = He said he was tired. · Pergunta sim/não = He asked if I was tired. · Pergunta wh- = He asked why I was tired. · Ordem = He told me to rest..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She asked me where the nearest pharmacy was.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm271S5.mp3"),
          options: [
            "She asked me where was the nearest pharmacy.",
            "She asked me where the nearest bank was.",
            "She asked me where the nearest pharmacy was.",
          ],
          correctAnswer: "She asked me where the nearest pharmacy was.",
          hint: "Escute a ordem e pharmacy / bank.",
          explanation: "Ótimo ouvido! “She asked me where the nearest pharmacy was.”",
          correction: "A frase é **She asked me where the nearest pharmacy was.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Don't park here.” → He told me ",
          after: " to park there.",
          answer: "not",
          hint: "**Ordem negativa**: told + pessoa + not to + verbo: “Don't worry.” → She told me not to worry.",
          explanation: "Isso! not to.",
          correction: "A resposta é **not**. not to.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele perguntou se eu queria café.",
          answer: ["He", "asked", "if", "I", "wanted", "coffee"],
          bank: ["He", "asked", "if", "I", "wanted", "coffee", "want", "that"],
          hint: HINT_2,
          explanation: "Perfeito! “He asked if I wanted coffee.” asked if + passado.",
          correction: "O certo é **He asked if I wanted coffee.** asked if + passado.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“What are you doing?” → She asked what I ",
          after: ".",
          options: ["am doing", "was doing", "was I doing"],
          correctAnswer: "was doing",
          hint: "**Pergunta com wh-**: asked + where / when / why / what + sujeito + verbo (ordem de afirmação): “Where do you live?” → He asked where I lived. (não ~~where did I live~~)",
          explanation: "Isso aí! Ordem afirmativa → was doing.",
          correction: "Quase! Ordem afirmativa → **was doing**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The teacher told us not to use our phones.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm271S9.mp3"),
          options: [
            "The teacher told us to use our phones.",
            "The teacher asked us not to use our phones.",
            "The teacher told us not to use our phones.",
          ],
          correctAnswer: "The teacher told us not to use our phones.",
          hint: "Escute not to / to e told / asked.",
          explanation: "Ótimo ouvido! “The teacher told us not to use our phones.”",
          correction: "A frase é **The teacher told us not to use our phones.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Can I sit here?” → He asked if he ",
          after: " sit there.",
          answer: "could",
          hint: HINT_2,
          explanation: "Isso! can → could. Set 23 completo! 🎉",
          correction: "A resposta é **could**. can → could.",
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

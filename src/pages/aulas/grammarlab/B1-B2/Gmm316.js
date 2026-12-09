import createLessonScreen from "../../LessonScreen";

// Articles: advanced uses (B1-B2), aula 4 (Places & institutions): go to school / to the school.
// Set 30 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "go to school / church / bed / work / prison / hospital sem the = pelo propósito (estudar, rezar, dormir…). the school / the hospital = o prédio: Mom went to the school to talk to the teacher.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My kids go to ",
          after: " school by bus.",
          options: ["(sem artigo)", "the", "a"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Para estudar → school (sem the).",
          correction: "Quase! Para estudar → school (sem the).",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Mom went to ",
          after: " school to talk to the teacher.",
          options: ["(sem artigo)", "the", "a"],
          correctAnswer: "the",
          hint: HINT,
          explanation: "Isso aí! O prédio → the school.",
          correction: "Quase! O prédio → **the** school.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'm tired. I'm going to ",
          after: " now.",
          answer: "bed",
          instruction: "Type the word for “cama”, without an article.",
          hint: HINT,
          explanation: "Isso! go to bed.",
          correction: "A resposta é **bed**. go to bed.",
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
            ["go to school", "estudar"],
            ["go to the school", "ir ao prédio"],
            ["be in hospital", "estar internado"],
            ["visit the hospital", "visitar o prédio"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a phrase, then its meaning.",
          hint: HINT,
          explanation: "Mandou bem! Com e sem the.",
          correction: "Esse par não combina. go to school = estudar · go to the school = ir ao prédio · be in hospital = estar internado · visit the hospital = visitar o prédio.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My grandfather is in hospital.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm316S5.mp3"),
          options: [
            "My grandfather is at the hospital.",
            "My grandmother is in hospital.",
            "My grandfather is in hospital.",
          ],
          correctAnswer: "My grandfather is in hospital.",
          hint: "Escute in hospital / at the hospital e grandfather / grandmother.",
          explanation: "Ótimo ouvido! “My grandfather is in hospital.”",
          correction: "A frase é **My grandfather is in hospital.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu vou para o trabalho às oito.",
          answer: ["I", "go", "to", "work", "at", "eight"],
          bank: ["I", "go", "to", "work", "at", "eight", "the", "a"],
          hint: HINT,
          explanation: "Perfeito! “I go to work at eight.” go to work (sem the).",
          correction: "O certo é **I go to work at eight.** go to work (sem the).",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What time do you get home from ",
          after: " work?",
          options: ["(sem artigo)", "the", "a"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! → from work.",
          correction: "Quase! → from work.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They go to ",
          after: " every Sunday.",
          answer: "church",
          instruction: "Type the word for “igreja”, without an article.",
          hint: HINT,
          explanation: "Isso! go to church.",
          correction: "A resposta é **church**. go to church.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I left my phone at the school.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm316S9.mp3"),
          options: [
            "I left my phone at school.",
            "I left my phone at the school.",
            "I left my keys at the school.",
          ],
          correctAnswer: "I left my phone at the school.",
          hint: "Escute the school / school e phone / keys.",
          explanation: "Ótimo ouvido! “I left my phone at the school.”",
          correction: "A frase é **I left my phone at the school.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He was sent to ",
          after: " prison for five years.",
          options: ["the", "a", "(sem artigo)"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Como presidiário → prison. Lição completa! 🎉",
          correction: "Quase! Como presidiário → prison.",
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

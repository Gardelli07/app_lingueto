import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 9 (Words & sentences): Sets 28–31, 33.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Comparativos**: much better, as… as, the more… the more. Quantificadores: much / many, a few / a little. Artigos: a / the / sem artigo. Phrasal verbs. Question tags e perguntas indiretas.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This hotel is ",
          after: " cheaper than the other one.",
          options: ["very", "much", "too"],
          correctAnswer: "much",
          hint: HINT,
          explanation: "Isso aí! → much cheaper.",
          correction: "Quase! → **much** cheaper.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "There are too ",
          after: " people here.",
          options: ["many", "much", "few"],
          correctAnswer: "many",
          hint: HINT,
          explanation: "Isso aí! Contável → many.",
          correction: "Quase! Contável → **many**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We have run out ",
          after: " milk.",
          answer: "of",
          hint: HINT,
          explanation: "Isso! run out of.",
          correction: "A resposta é **of**. run out of.",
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
            ["the more…", "the better"],
            ["a few", "contáveis"],
            ["a little", "incontáveis"],
            ["isn't it?", "question tag"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a phrase, then its match.",
          hint: HINT,
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. the more… = the better · a few = contáveis · a little = incontáveis · isn't it? = question tag.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Could you tell me where the nearest pharmacy is?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm349S5.mp3"),
          options: [
            "Could you tell me where is the nearest pharmacy?",
            "Could you tell me where the nearest pharmacy is?",
            "Could you tell me where the nearest bank is?",
          ],
          correctAnswer: "Could you tell me where the nearest pharmacy is?",
          hint: "Escute a ordem e pharmacy / bank.",
          explanation: "Ótimo ouvido! “Could you tell me where the nearest pharmacy is?”",
          correction: "A frase é **Could you tell me where the nearest pharmacy is?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela é engenheira, não é?",
          answer: ["She's", "an", "engineer,", "isn't", "she"],
          bank: ["She's", "an", "engineer,", "isn't", "she", "a", "doesn't"],
          hint: HINT,
          explanation: "Perfeito! “She's an engineer, isn't she?” an + tag.",
          correction: "O certo é **She's an engineer, isn't she?** an + tag.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You don't like sushi, ",
          after: "?",
          options: ["don't you", "are you", "do you"],
          correctAnswer: "do you",
          hint: HINT,
          explanation: "Isso aí! Negativa → do you?",
          correction: "Quase! Negativa → **do you**?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "It's the best meal I've ever ",
          after: " (eat).",
          answer: "eaten",
          hint: HINT,
          explanation: "Isso! ever eaten.",
          correction: "A resposta é **eaten**. ever eaten.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The more you practise, the better you get.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm349S9.mp3"),
          options: [
            "The more you practise, the better you get.",
            "The more you practise, the more you get.",
            "The less you practise, the worse you get.",
          ],
          correctAnswer: "The more you practise, the better you get.",
          hint: "Escute com atenção.",
          explanation: "Ótimo ouvido! “The more you practise, the better you get.”",
          correction: "A frase é **The more you practise, the better you get.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm from ",
          after: " Brazil.",
          options: ["the", "a", "(sem artigo)"],
          correctAnswer: "(sem artigo)",
          hint: HINT,
          explanation: "Isso aí! Países (maioria) → sem artigo. Lição completa! 🎉",
          correction: "Quase! Países (maioria) → sem artigo.",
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

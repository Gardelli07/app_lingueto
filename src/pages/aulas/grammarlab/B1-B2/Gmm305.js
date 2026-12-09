import createLessonScreen from "../../LessonScreen";

// Comparatives & superlatives (advanced) (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 28 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Para aumentar a diferença**: much / far / a lot + comparativo (much cheaper). Para diminuir: a bit / a little / slightly (a bit bigger).";
const HINT_2 =
  "**The + comparativo…, the + comparativo = quanto mais…, mais…**: The more you practise, the better you get.";
const HINT_3 =
  "**Curtos**: -er / the -est (cheap → cheaper → the cheapest). Longos: more / the most (expensive → more expensive). Irregulares: good → better → the best · bad → worse → the worst · far → farther/further → the farthest.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This car is ",
          after: " faster than mine.",
          options: ["very", "too", "much"],
          correctAnswer: "much",
          hint: HINT,
          explanation: "Isso aí! → much faster.",
          correction: "Quase! → **much** faster.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm not as tall ",
          after: " my dad.",
          options: ["than", "as", "like"],
          correctAnswer: "as",
          hint: "**as + adjetivo + as = tão… quanto**: She's as tall as me. not as… as = não tão… quanto: It's not as hot as yesterday.",
          explanation: "Isso aí! not as… as.",
          correction: "Quase! not **as**… as.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The more you smile, ",
          after: " you feel.",
          options: ["happier", "the happier", "the happiest"],
          correctAnswer: "the happier",
          hint: HINT_2,
          explanation: "Isso aí! → the happier.",
          correction: "Quase! → **the happier**.",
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
            ["the best", "o melhor"],
            ["much better", "muito melhor"],
            ["as good as", "tão bom quanto"],
            ["better and better", "cada vez melhor"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT_3,
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. the best = o melhor · much better = muito melhor · as good as = tão bom quanto · better and better = cada vez melhor.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It's getting more and more difficult to find parking.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm305S5.mp3"),
          options: [
            "It's getting more and more difficult to find parking.",
            "It's getting easier and easier to find parking.",
            "It's getting more and more difficult to find a hotel.",
          ],
          correctAnswer: "It's getting more and more difficult to find parking.",
          hint: "Escute difficult / easier e parking / a hotel.",
          explanation: "Ótimo ouvido! “It's getting more and more difficult to find parking.”",
          correction: "A frase é **It's getting more and more difficult to find parking.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She's the smartest person I've ever ",
          after: " (know).",
          answer: "known",
          hint: "the + superlativo + I've ever + particípio = o mais… que eu já…: It's the most beautiful place I've ever seen.",
          explanation: "Isso! ever + known.",
          correction: "A resposta é **known**. ever + known.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Quanto mais, melhor.",
          answer: ["The", "more,", "the", "better"],
          bank: ["The", "more,", "the", "better", "most", "best"],
          hint: HINT_2,
          explanation: "Perfeito! “The more, the better.” The more, the better.",
          correction: "O certo é **The more, the better.** The more, the better.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This beach is ",
          after: " more crowded than the other one.",
          options: ["very", "too", "slightly"],
          correctAnswer: "slightly",
          hint: HINT,
          explanation: "Isso aí! Pequena diferença → slightly.",
          correction: "Quase! Pequena diferença → **slightly**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Today isn't as sunny as yesterday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm305S9.mp3"),
          options: [
            "Today isn't as sunny as yesterday.",
            "Today is as sunny as yesterday.",
            "Today isn't as windy as yesterday.",
          ],
          correctAnswer: "Today isn't as sunny as yesterday.",
          hint: "Escute isn't / is e sunny / windy.",
          explanation: "Ótimo ouvido! “Today isn't as sunny as yesterday.”",
          correction: "A frase é **Today isn't as sunny as yesterday.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "This is the ",
          after: " (bad) restaurant in the city.",
          answer: "worst",
          hint: HINT_3,
          explanation: "Isso! bad → the worst. Set 28 completo! 🎉",
          correction: "A resposta é **worst**. bad → the worst.",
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

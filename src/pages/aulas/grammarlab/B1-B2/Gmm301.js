import createLessonScreen from "../../LessonScreen";

// Comparatives & superlatives (advanced) (B1-B2), aula 3 (As… as / not as… as): igualdade e diferença.
// Set 28 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**as + adjetivo + as = tão… quanto**: She's as tall as me. not as… as = não tão… quanto: It's not as hot as yesterday.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's ",
          after: " tall as her brother.",
          options: ["so", "more", "as"],
          correctAnswer: "as",
          hint: HINT,
          explanation: "Isso aí! Igualdade → as tall as.",
          correction: "Quase! Igualdade → **as** tall as.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's not as hot ",
          after: " yesterday.",
          options: ["as", "than", "like"],
          correctAnswer: "as",
          hint: HINT,
          explanation: "Isso aí! not as… as.",
          correction: "Quase! not **as**… as.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Tampa isn't as big ",
          after: " Miami.",
          answer: "as",
          hint: HINT,
          explanation: "Isso! not as big as.",
          correction: "A resposta é **as**. not as big as.",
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
            ["as big as", "tão grande quanto"],
            ["not as cheap as", "não tão barato quanto"],
            ["as soon as possible", "o mais rápido possível"],
            ["twice as expensive as", "duas vezes mais caro que"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! As… as.",
          correction: "Esse par não combina. as big as = tão grande quanto · not as cheap as = não tão barato quanto · as soon as possible = o mais rápido possível · twice as expensive as = duas vezes mais caro que.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The food here is not as good as in Brazil.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm301S5.mp3"),
          options: [
            "The food here is not as good as in Brazil.",
            "The food here is as good as in Brazil.",
            "The food here is not as cheap as in Brazil.",
          ],
          correctAnswer: "The food here is not as good as in Brazil.",
          hint: "Escute not as / as e good / cheap.",
          explanation: "Ótimo ouvido! “The food here is not as good as in Brazil.”",
          correction: "A frase é **The food here is not as good as in Brazil.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Meu inglês não é tão bom quanto o seu.",
          answer: ["My", "English", "isn't", "as", "good", "as", "yours"],
          bank: [
            "My",
            "English",
            "isn't",
            "as",
            "good",
            "as",
            "yours",
            "than",
            "better",
          ],
          hint: HINT,
          explanation: "Perfeito! “My English isn't as good as yours.” not as… as.",
          correction: "O certo é **My English isn't as good as yours.** not as… as.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Please call me as soon ",
          after: " possible.",
          options: ["than", "as", "like"],
          correctAnswer: "as",
          hint: HINT,
          explanation: "Isso aí! as soon as possible.",
          correction: "Quase! **as** soon as possible.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "This phone is twice ",
          after: " expensive as the old one.",
          answer: "as",
          hint: HINT,
          explanation: "Isso! twice as expensive as.",
          correction: "A resposta é **as**. twice as expensive as.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He runs as fast as a professional athlete.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm301S9.mp3"),
          options: [
            "He runs faster than a professional athlete.",
            "He swims as fast as a professional athlete.",
            "He runs as fast as a professional athlete.",
          ],
          correctAnswer: "He runs as fast as a professional athlete.",
          hint: "Escute as fast as / faster than e runs / swims.",
          explanation: "Ótimo ouvido! “He runs as fast as a professional athlete.”",
          correction: "A frase é **He runs as fast as a professional athlete.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The movie wasn't ",
          after: " good as the book.",
          options: ["so as", "as", "more"],
          correctAnswer: "as",
          hint: HINT,
          explanation: "Isso aí! not as good as. Lição completa! 🎉",
          correction: "Quase! not **as** good as.",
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

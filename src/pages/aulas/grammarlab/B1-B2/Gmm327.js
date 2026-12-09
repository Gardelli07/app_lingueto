import createLessonScreen from "../../LessonScreen";

// Linking words & connectors (B1-B2), aula 1 (Contrast: but, although, though): contraste.
// Set 32 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "but liga duas partes (…, but…). although / though + frase completa = embora: Although it was cold, we went out. though também vai no fim da frase (informal): It was cold. We went out, though.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " it was cold, we went to the beach.",
          options: ["Although", "But", "Because"],
          correctAnswer: "Although",
          hint: HINT,
          explanation: "Isso aí! Contraste → Although.",
          correction: "Quase! Contraste → **Although**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I like Miami, ",
          after: " it's too hot in summer.",
          options: ["although", "but", "so"],
          correctAnswer: "but",
          hint: HINT,
          explanation: "Isso aí! Liga duas partes → but.",
          correction: "Quase! Liga duas partes → **but**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "",
          after: " she was tired, she finished the report.",
          answer: "Although",
          instruction: "Type the word for “embora”. Starts with A.",
          hint: HINT,
          explanation: "Isso! Although.",
          correction: "A resposta é **Although**. Although.",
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
            ["but", "mas"],
            ["although", "embora"],
            ["though", "mas / embora (informal)"],
            ["even though", "mesmo que"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Contraste.",
          correction: "Esse par não combina. but = mas · although = embora · though = mas / embora (informal) · even though = mesmo que.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Although the hotel was cheap, it was very clean.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm327S5.mp3"),
          options: [
            "Although the hotel was cheap, it was very clean.",
            "Because the hotel was cheap, it was very clean.",
            "Although the hotel was cheap, it was very dirty.",
          ],
          correctAnswer: "Although the hotel was cheap, it was very clean.",
          hint: "Escute Although / Because e clean / dirty.",
          explanation: "Ótimo ouvido! “Although the hotel was cheap, it was very clean.”",
          correction: "A frase é **Although the hotel was cheap, it was very clean.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Embora estivesse chovendo, nós saímos.",
          answer: ["Although", "it", "was", "raining,", "we", "went", "out"],
          bank: [
            "Although",
            "it",
            "was",
            "raining,",
            "we",
            "went",
            "out",
            "But",
            "Despite",
          ],
          hint: HINT,
          explanation: "Perfeito! “Although it was raining, we went out.” Although + frase.",
          correction: "O certo é **Although it was raining, we went out.** Although + frase.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The food was good. The service was slow, ",
          after: ".",
          options: ["although", "but", "though"],
          correctAnswer: "though",
          hint: HINT,
          explanation: "Isso aí! No fim da frase → though.",
          correction: "Quase! No fim da frase → **though**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Even ",
          after: " I studied a lot, I failed the test.",
          answer: "though",
          hint: HINT,
          explanation: "Isso! Even though.",
          correction: "A resposta é **though**. Even though.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I love my job, but the salary is low.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm327S9.mp3"),
          options: [
            "I love my job, although the salary is high.",
            "I love my job, but the hours are long.",
            "I love my job, but the salary is low.",
          ],
          correctAnswer: "I love my job, but the salary is low.",
          hint: "Escute but / although e o final.",
          explanation: "Ótimo ouvido! “I love my job, but the salary is low.”",
          correction: "A frase é **I love my job, but the salary is low.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We had a great time ",
          after: " the bad weather was a problem.",
          options: ["despite", "although", "however"],
          correctAnswer: "although",
          hint: HINT,
          explanation: "Isso aí! + frase completa → although. Lição completa! 🎉",
          correction: "Quase! + frase completa → **although**.",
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

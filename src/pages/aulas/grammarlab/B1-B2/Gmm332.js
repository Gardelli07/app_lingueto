import createLessonScreen from "../../LessonScreen";

// Linking words & connectors (B1-B2), aula 6 (Addition & sequence): also, moreover, in addition, firstly, finally.
// Set 32 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Adição**: also · too · moreover / furthermore (formal) · in addition. Sequência: firstly · then · after that · finally.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: ", the price includes breakfast.",
          options: ["However", "Although", "In addition"],
          correctAnswer: "In addition",
          hint: HINT,
          explanation: "Isso aí! Adição → In addition.",
          correction: "Quase! Adição → **In addition**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The hotel is cheap. It's ",
          after: " close to the beach.",
          options: ["too", "moreover", "also"],
          correctAnswer: "also",
          hint: HINT,
          explanation: "Isso aí! Antes do adjetivo → also.",
          correction: "Quase! Antes do adjetivo → **also**.",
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
          after: ", open the app. Then, choose your seat.",
          answer: "Firstly",
          instruction: "Type the word for “primeiro”. Starts with F.",
          hint: HINT,
          explanation: "Isso! Firstly.",
          correction: "A resposta é **Firstly**. Firstly.",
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
            ["firstly", "primeiramente"],
            ["then", "depois"],
            ["after that", "depois disso"],
            ["finally", "finalmente"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Sequência.",
          correction: "Esse par não combina. firstly = primeiramente · then = depois · after that = depois disso · finally = finalmente.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Moreover, the apartment has a great view.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm332S5.mp3"),
          options: [
            "However, the apartment has a great view.",
            "Moreover, the apartment has a great view.",
            "Moreover, the apartment has a great pool.",
          ],
          correctAnswer: "Moreover, the apartment has a great view.",
          hint: "Escute Moreover / However e view / pool.",
          explanation: "Ótimo ouvido! “Moreover, the apartment has a great view.”",
          correction: "A frase é **Moreover, the apartment has a great view.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Além disso, o curso é grátis.",
          answer: ["In", "addition,", "the", "course", "is", "free"],
          bank: [
            "In",
            "addition,",
            "the",
            "course",
            "is",
            "free",
            "However,",
            "Also",
          ],
          hint: HINT,
          explanation: "Perfeito! “In addition, the course is free.” In addition.",
          correction: "O certo é **In addition, the course is free.** In addition.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I speak English and Spanish ",
          after: ".",
          options: ["too", "also", "moreover"],
          correctAnswer: "too",
          hint: HINT,
          explanation: "Isso aí! No fim → too.",
          correction: "Quase! No fim → **too**.",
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
          after: ", we went back to the hotel.",
          answer: "Finally",
          instruction: "Type the word for “finalmente”. Starts with F.",
          hint: HINT,
          explanation: "Isso! Finally.",
          correction: "A resposta é **Finally**. Finally.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "First, we visited Miami. After that, we drove to Key West.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm332S9.mp3"),
          options: [
            "First, we visited Orlando. After that, we drove to Key West.",
            "First, we visited Miami. After that, we drove to Key West.",
            "First, we visited Miami. Finally, we drove to Key West.",
          ],
          correctAnswer: "First, we visited Miami. After that, we drove to Key West.",
          hint: "Escute Miami / Orlando e After that / Finally.",
          explanation: "Ótimo ouvido! “First, we visited Miami. After that, we drove to Key West.”",
          correction: "A frase é **First, we visited Miami. After that, we drove to Key West.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The job pays well. ",
          after: ", it has great benefits.",
          options: ["However", "Although", "Furthermore"],
          correctAnswer: "Furthermore",
          hint: HINT,
          explanation: "Isso aí! Adição formal → Furthermore. Lição completa! 🎉",
          correction: "Quase! Adição formal → **Furthermore**.",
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

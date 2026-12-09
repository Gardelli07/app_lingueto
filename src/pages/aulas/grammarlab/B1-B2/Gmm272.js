import createLessonScreen from "../../LessonScreen";

// Defining relative clauses (B1-B2), aula 1 (Who): pessoas.
// Set 24 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**who (ou that) = que, para pessoas**: The woman who lives next door is a doctor.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The woman ",
          after: " lives next door is a doctor.",
          options: ["which", "who", "where"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa → who.",
          correction: "Quase! Pessoa → **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I have a friend ",
          after: " speaks five languages.",
          options: ["who", "which", "whose"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa → who.",
          correction: "Quase! Pessoa → **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The man ",
          after: " called you is my uncle.",
          answer: "who",
          hint: HINT,
          explanation: "Isso! Pessoa → who.",
          correction: "A resposta é **who**. Pessoa → who.",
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
            ["a teacher", "is a person who teaches."],
            ["a chef", "is a person who cooks in a restaurant."],
            ["a pilot", "is a person who flies planes."],
            ["a lifeguard", "is a person who saves swimmers."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its definition.",
          hint: HINT,
          explanation: "Mandou bem! Definições com who.",
          correction: "Esse par não combina. a teacher = is a person who teaches. · a chef = is a person who cooks in a restaurant. · a pilot = is a person who flies planes. · a lifeguard = is a person who saves swimmers..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The girl who won the race is my cousin.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm272S5.mp3"),
          options: [
            "The girl who won the race is my cousin.",
            "The girl who won the prize is my cousin.",
            "The girl which won the race is my cousin.",
          ],
          correctAnswer: "The girl who won the race is my cousin.",
          hint: "Escute race / prize e who / which.",
          explanation: "Ótimo ouvido! “The girl who won the race is my cousin.”",
          correction: "A frase é **The girl who won the race is my cousin.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O homem que mora aqui é americano.",
          answer: ["The", "man", "who", "lives", "here", "is", "American"],
          bank: [
            "The",
            "man",
            "who",
            "lives",
            "here",
            "is",
            "American",
            "which",
            "live",
          ],
          hint: HINT,
          explanation: "Perfeito! “The man who lives here is American.” Pessoa → who.",
          correction: "O certo é **The man who lives here is American.** Pessoa → who.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Do you know the people ",
          after: " own this house?",
          options: ["which", "who", "where"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoas → who.",
          correction: "Quase! Pessoas → **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "A dentist is a person who ",
          after: " (look) after your teeth.",
          answer: "looks",
          hint: HINT,
          explanation: "Isso! who + looks.",
          correction: "A resposta é **looks**. who + looks.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I met a woman who works at Disney.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm272S9.mp3"),
          options: [
            "I met a woman who worked at Disney.",
            "I met a man who works at Disney.",
            "I met a woman who works at Disney.",
          ],
          correctAnswer: "I met a woman who works at Disney.",
          hint: "Escute works / worked e woman / man.",
          explanation: "Ótimo ouvido! “I met a woman who works at Disney.”",
          correction: "A frase é **I met a woman who works at Disney.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The students ",
          after: " passed the exam got a certificate.",
          options: ["who", "which", "whose"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoas → who. Lição completa! 🎉",
          correction: "Quase! Pessoas → **who**.",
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

import createLessonScreen from "../../LessonScreen";

// SET 14 (B1-B2), aula 2 (Can't (certain: no)): conclusão lógica negativa.
// Set 14 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**can't + verbo = tenho quase certeza que não**: That can't be true! (= Não pode ser verdade.) O contrário de must aqui é can't, não mustn't.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That ",
          after: " be true! It's impossible.",
          options: ["mustn't", "must", "can't"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Certeza que não → can't be true.",
          correction: "Quase! Certeza que não → **can't** be true.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " be at work. I just saw him at the gym.",
          options: ["can't", "mustn't", "must"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Certeza que não → can't (não mustn't).",
          correction: "Quase! Certeza que não → **can't** (não mustn't).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She only ate an hour ago. She can ",
          after: " (not) be hungry already.",
          answer: "not",
          instruction: "Type the missing word: can + ? = can't.",
          hint: HINT,
          explanation: "Isso! can not = can't.",
          correction: "A resposta é **not**. can not = can't.",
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
            ["That can't be true.", "Não pode ser verdade."],
            ["He can't be serious.", "Ele não pode estar falando sério."],
            ["It can't be him.", "Não pode ser ele."],
            ["She can't be twenty.", "Ela não pode ter vinte anos."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Can't de dedução.",
          correction: "Esse par não combina. That can't be true. = Não pode ser verdade. · He can't be serious. = Ele não pode estar falando sério. · It can't be him. = Não pode ser ele. · She can't be twenty. = Ela não pode ter vinte anos..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You can't be serious!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm207S5.mp3"),
          options: [
            "You must be serious!",
            "You can't be serious!",
            "You can't be sorry!",
          ],
          correctAnswer: "You can't be serious!",
          hint: "Escute can't / must e serious / sorry.",
          explanation: "Ótimo ouvido! “You can't be serious!”",
          correction: "A frase é **You can't be serious!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Não pode ser a casa dele.",
          answer: ["It", "can't", "be", "his", "house"],
          bank: ["It", "can't", "be", "his", "house", "mustn't", "is"],
          hint: HINT,
          explanation: "Perfeito! “It can't be his house.” Certeza que não → can't be.",
          correction: "O certo é **It can't be his house.** Certeza que não → can't be.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This bag ",
          after: " be Maria's. She never uses pink.",
          options: ["mustn't", "can't", "must"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Certeza que não → can't be.",
          correction: "Quase! Certeza que não → **can't** be.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "It costs only 40 dollars. That can't ",
          after: " (be) a real Rolex.",
          answer: "be",
          hint: HINT,
          explanation: "Isso! can't + be.",
          correction: "A resposta é **be**. can't + be.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They can't be on holiday. Their car is outside.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm207S9.mp3"),
          options: [
            "They must be on holiday. Their car isn't outside.",
            "They can't be at home. Their car isn't outside.",
            "They can't be on holiday. Their car is outside.",
          ],
          correctAnswer: "They can't be on holiday. Their car is outside.",
          hint: "Escute can't / must e is / isn't.",
          explanation: "Ótimo ouvido! “They can't be on holiday. Their car is outside.”",
          correction: "A frase é **They can't be on holiday. Their car is outside.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " be tired! You slept for twelve hours!",
          options: ["can't", "must", "mustn't"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Dormiu 12 horas → can't be tired. Lição completa! 🎉",
          correction: "Quase! Dormiu 12 horas → **can't** be tired.",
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

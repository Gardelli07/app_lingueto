import createLessonScreen from "../../LessonScreen";

// SET 19 (B1-B2), aula 5 (Wish + would): reclamação, querer que alguém mude.
// Set 19 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "I wish + pessoa + would + verbo = reclamação, quero que outra pessoa mude: I wish you would stop talking. Não use 'I wish I would'.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish you ",
          after: " stop talking. I'm trying to work!",
          options: ["will", "would", "had"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! Reclamação → would stop.",
          correction: "Quase! Reclamação → **would** stop.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish it ",
          after: " raining. I want to go out.",
          options: ["stops", "had stopped", "would stop"],
          correctAnswer: "would stop",
          hint: HINT,
          explanation: "Isso aí! Querer que mude → would stop.",
          correction: "Quase! Querer que mude → **would stop**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I wish my neighbours ",
          after: " (would) turn the music down.",
          answer: "would",
          instruction: "Type the auxiliary verb.",
          hint: HINT,
          explanation: "Isso! would.",
          correction: "A resposta é **would**. would.",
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
            ["I wish you would listen.", "Queria que você escutasse."],
            ["I wish he would call.", "Queria que ele ligasse."],
            ["I wish they would be quiet.", "Queria que ficassem quietos."],
            [
              "I wish it would stop raining.",
              "Queria que parasse de chover.",
            ],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Wish + would.",
          correction: "Esse par não combina. I wish you would listen. = Queria que você escutasse. · I wish he would call. = Queria que ele ligasse. · I wish they would be quiet. = Queria que ficassem quietos. · I wish it would stop raining. = Queria que parasse de chover..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I wish you wouldn't leave your clothes on the floor.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm243S5.mp3"),
          options: [
            "I wish you would leave your clothes on the floor.",
            "I wish you wouldn't leave your shoes on the floor.",
            "I wish you wouldn't leave your clothes on the floor.",
          ],
          correctAnswer: "I wish you wouldn't leave your clothes on the floor.",
          hint: "Escute wouldn't / would e clothes / shoes.",
          explanation: "Ótimo ouvido! “I wish you wouldn't leave your clothes on the floor.”",
          correction: "A frase é **I wish you wouldn't leave your clothes on the floor.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu queria que você parasse de reclamar.",
          answer: ["I", "wish", "you", "would", "stop", "complaining"],
          bank: [
            "I",
            "wish",
            "you",
            "would",
            "stop",
            "complaining",
            "will",
            "stopped",
          ],
          hint: HINT,
          explanation: "Perfeito! “I wish you would stop complaining.” wish + you would…",
          correction: "O certo é **I wish you would stop complaining.** wish + you would…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish my brother ",
          after: " my things without asking.",
          options: ["wouldn't take", "doesn't take", "hadn't taken"],
          correctAnswer: "wouldn't take",
          hint: HINT,
          explanation: "Isso aí! Reclamação → wouldn't take.",
          correction: "Quase! Reclamação → **wouldn't take**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I wish the bus would ",
          after: " (come). We've been waiting for ages!",
          answer: "come",
          hint: HINT,
          explanation: "Isso! would + come.",
          correction: "A resposta é **come**. would + come.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I wish people would drive more carefully.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm243S9.mp3"),
          options: [
            "I wish people would talk more carefully.",
            "I wish people would drive more carefully.",
            "I wish people drove more carefully.",
          ],
          correctAnswer: "I wish people would drive more carefully.",
          hint: "Escute drive / talk e would drive / drove.",
          explanation: "Ótimo ouvido! “I wish people would drive more carefully.”",
          correction: "A frase é **I wish people would drive more carefully.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish you ",
          after: " always late!",
          options: ["won't be", "weren't to", "wouldn't be"],
          correctAnswer: "wouldn't be",
          hint: HINT,
          explanation: "Isso aí! → wouldn't be. Lição completa! 🎉",
          correction: "Quase! → **wouldn't be**.",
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

import createLessonScreen from "../../LessonScreen";

// Phrasal verbs (B1-B2), aula 1 (What is a phrasal verb?): verbo + partícula com novo sentido.
// Set 31 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Phrasal verb = verbo + partícula (up, off, on, out, after…) com sentido novo: give up = desistir · look after = cuidar · find out = descobrir.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't give ",
          after: "! You can do it!",
          options: ["up", "off", "out"],
          correctAnswer: "up",
          hint: HINT,
          explanation: "Isso aí! Desistir → give up.",
          correction: "Quase! Desistir → give **up**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Can you look ",
          after: " my dog this weekend?",
          options: ["at", "for", "after"],
          correctAnswer: "after",
          hint: HINT,
          explanation: "Isso aí! Cuidar → look after.",
          correction: "Quase! Cuidar → look **after**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I need to find ",
          after: " what time the park opens.",
          answer: "out",
          hint: HINT,
          explanation: "Isso! Descobrir → find out.",
          correction: "A resposta é **out**. Descobrir → find out.",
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
            ["give up", "desistir"],
            ["look after", "cuidar de"],
            ["find out", "descobrir"],
            ["grow up", "crescer"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Phrasal verbs.",
          correction: "Esse par não combina. give up = desistir · look after = cuidar de · find out = descobrir · grow up = crescer.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I grew up in a small town in Brazil.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm320S5.mp3"),
          options: [
            "I grew up in a small town in Brazil.",
            "I grew up in a big city in Brazil.",
            "I gave up in a small town in Brazil.",
          ],
          correctAnswer: "I grew up in a small town in Brazil.",
          hint: "Escute small town / big city e grew up / gave up.",
          explanation: "Ótimo ouvido! “I grew up in a small town in Brazil.”",
          correction: "A frase é **I grew up in a small town in Brazil.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela desistiu de fumar.",
          answer: ["She", "gave", "up", "smoking"],
          bank: ["She", "gave", "up", "smoking", "out", "smoke"],
          hint: HINT,
          explanation: "Perfeito! “She gave up smoking.” give up + -ing.",
          correction: "O certo é **She gave up smoking.** give up + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Look ",
          after: "! There's a car coming!",
          options: ["after", "out", "up"],
          correctAnswer: "out",
          hint: HINT,
          explanation: "Isso aí! Cuidado → look out.",
          correction: "Quase! Cuidado → look **out**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "What time did you wake ",
          after: " this morning?",
          answer: "up",
          hint: HINT,
          explanation: "Isso! Acordar → wake up.",
          correction: "A resposta é **up**. Acordar → wake up.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Can you find out how much the tickets cost?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm320S9.mp3"),
          options: [
            "Can you find out how much the tickets cost?",
            "Can you find out how much the hotel costs?",
            "Can you look up how much the tickets cost?",
          ],
          correctAnswer: "Can you find out how much the tickets cost?",
          hint: "Escute tickets / hotel e find out / look up.",
          explanation: "Ótimo ouvido! “Can you find out how much the tickets cost?”",
          correction: "A frase é **Can you find out how much the tickets cost?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll look ",
          after: " the word in the dictionary.",
          options: ["after", "out", "up"],
          correctAnswer: "up",
          hint: HINT,
          explanation: "Isso aí! Procurar (informação) → look up. Lição completa! 🎉",
          correction: "Quase! Procurar (informação) → look **up**.",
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

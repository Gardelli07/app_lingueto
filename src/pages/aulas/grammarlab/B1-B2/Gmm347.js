import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 7 (Passive & reported speech): Sets 20–23.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Passiva**: be + particípio (is made, was built, has been sold, will be sent). have something done. Reported speech: tempo um passo atrás, said / told me, asked if / where, told me (not) to.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This bridge ",
          after: " in 1950.",
          options: ["built", "was built", "has built"],
          correctAnswer: "was built",
          hint: HINT,
          explanation: "Isso aí! Passiva passado → was built.",
          correction: "Quase! Passiva passado → **was built**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She told me she ",
          after: " tired.",
          options: ["was", "is", "were"],
          correctAnswer: "was",
          hint: HINT,
          explanation: "Isso aí! Reported → was.",
          correction: "Quase! Reported → **was**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I had my car ",
          after: " (wash) yesterday.",
          answer: "washed",
          hint: HINT,
          explanation: "Isso! had my car washed.",
          correction: "A resposta é **washed**. had my car washed.",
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
            ["is made", "é feito"],
            ["has been sold", "foi vendido"],
            ["He said he was busy.", "discurso indireto"],
            ["She told me to wait.", "ordem indireta"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a phrase, then its meaning.",
          hint: HINT,
          explanation: "Mandou bem! Passiva e discurso indireto.",
          correction: "Esse par não combina. is made = é feito · has been sold = foi vendido · He said he was busy. = discurso indireto · She told me to wait. = ordem indireta.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The flight has been cancelled because of the storm.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm347S5.mp3"),
          options: [
            "The flight has been delayed because of the storm.",
            "The flight has been cancelled because of the storm.",
            "The flight was cancelled because of the fog.",
          ],
          correctAnswer: "The flight has been cancelled because of the storm.",
          hint: "Escute cancelled / delayed e storm / fog.",
          explanation: "Ótimo ouvido! “The flight has been cancelled because of the storm.”",
          correction: "A frase é **The flight has been cancelled because of the storm.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele perguntou onde eu morava.",
          answer: ["He", "asked", "where", "I", "lived"],
          bank: ["He", "asked", "where", "I", "lived", "did", "live"],
          hint: HINT,
          explanation: "Perfeito! “He asked where I lived.” Pergunta indireta.",
          correction: "O certo é **He asked where I lived.** Pergunta indireta.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The doctor told me ",
          after: " smoke.",
          options: ["don't", "to not", "not to"],
          correctAnswer: "not to",
          hint: HINT,
          explanation: "Isso aí! → not to.",
          correction: "Quase! → **not to**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The results will be ",
          after: " (announce) tomorrow.",
          answer: "announced",
          hint: HINT,
          explanation: "Isso! will be announced.",
          correction: "A resposta é **announced**. will be announced.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She asked me if I wanted to go to the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm347S9.mp3"),
          options: [
            "She asked me if I wanted to go to the beach.",
            "She asked me if I want to go to the beach.",
            "She asked me if I wanted to go to the mall.",
          ],
          correctAnswer: "She asked me if I wanted to go to the beach.",
          hint: "Escute wanted / want e beach / mall.",
          explanation: "Ótimo ouvido! “She asked me if I wanted to go to the beach.”",
          correction: "A frase é **She asked me if I wanted to go to the beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I'll call you.” → He said he ",
          after: " call me.",
          options: ["will", "can", "would"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! will → would. Lição completa! 🎉",
          correction: "Quase! will → **would**.",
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

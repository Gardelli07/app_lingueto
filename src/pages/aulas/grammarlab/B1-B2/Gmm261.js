import createLessonScreen from "../../LessonScreen";

// Reported speech: statements (B1-B2), aula 2 (Tense changes): present → past, past → past perfect.
// Set 22 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**No discurso indireto o tempo volta um passo**: presente → passado (“I'm tired” → he said he was tired) · passado / present perfect → past perfect (“I saw it” → she said she had seen it).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I'm tired.” → He said he ",
          after: " tired.",
          options: ["was", "is", "has been"],
          correctAnswer: "was",
          hint: HINT,
          explanation: "Isso aí! am → was.",
          correction: "Quase! am → **was**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I like pizza.” → She said she ",
          after: " pizza.",
          options: ["likes", "liked", "has liked"],
          correctAnswer: "liked",
          hint: HINT,
          explanation: "Isso aí! like → liked.",
          correction: "Quase! like → **liked**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“I saw the film.” → He said he had ",
          after: " (see) the film.",
          answer: "seen",
          hint: HINT,
          explanation: "Isso! saw → had seen.",
          correction: "A resposta é **seen**. saw → had seen.",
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
            ["“I am happy.”", "She said she was happy."],
            ["“I'm working.”", "She said she was working."],
            ["“I've finished.”", "She said she had finished."],
            ["“I lost it.”", "She said she had lost it."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the direct speech, then the reported speech.",
          hint: HINT,
          explanation: "Mandou bem! Mudanças de tempo.",
          correction: "Esse par não combina. “I am happy.” = She said she was happy. · “I'm working.” = She said she was working. · “I've finished.” = She said she had finished. · “I lost it.” = She said she had lost it..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She said she was living in Orlando.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm261S5.mp3"),
          options: [
            "She said she is living in Orlando.",
            "She said she was living in Orlando.",
            "She said she was living in Tampa.",
          ],
          correctAnswer: "She said she was living in Orlando.",
          hint: "Escute was / is e Orlando / Tampa.",
          explanation: "Ótimo ouvido! “She said she was living in Orlando.”",
          correction: "A frase é **She said she was living in Orlando.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele disse que tinha perdido as chaves.",
          answer: ["He", "said", "he", "had", "lost", "his", "keys"],
          bank: ["He", "said", "he", "had", "lost", "his", "keys", "has", "told"],
          hint: HINT,
          explanation: "Perfeito! “He said he had lost his keys.” past → past perfect.",
          correction: "O certo é **He said he had lost his keys.** past → past perfect.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“We're watching TV.” → They said they ",
          after: " TV.",
          options: ["are watching", "watched", "were watching"],
          correctAnswer: "were watching",
          hint: HINT,
          explanation: "Isso aí! are watching → were watching.",
          correction: "Quase! are watching → **were watching**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“I have never been to Miami.” → She said she ",
          after: " never been to Miami.",
          answer: "had",
          hint: HINT,
          explanation: "Isso! have → had.",
          correction: "A resposta é **had**. have → had.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He said he had already eaten.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm261S9.mp3"),
          options: [
            "He said he had already eaten.",
            "He said he has already eaten.",
            "He said he had already left.",
          ],
          correctAnswer: "He said he had already eaten.",
          hint: "Escute had / has e eaten / left.",
          explanation: "Ótimo ouvido! “He said he had already eaten.”",
          correction: "A frase é **He said he had already eaten.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I don't know.” → He said he ",
          after: " know.",
          options: ["didn't", "doesn't", "hadn't"],
          correctAnswer: "didn't",
          hint: HINT,
          explanation: "Isso aí! don't → didn't. Lição completa! 🎉",
          correction: "Quase! don't → **didn't**.",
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

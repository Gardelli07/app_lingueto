import createLessonScreen from "../../LessonScreen";

// Reported questions & commands (B1-B2), aula 1 (Yes/no questions): asked if / whether.
// Set 23 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pergunta de sim/não no indireto**: asked if / whether + frase afirmativa (sem do/does/did): “Are you ready?” → She asked if I was ready.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Are you ready?” → She asked ",
          after: " I was ready.",
          options: ["if", "that", "do"],
          correctAnswer: "if",
          hint: HINT,
          explanation: "Isso aí! Sim/não → if.",
          correction: "Quase! Sim/não → **if**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Do you like sushi?” → He asked if I ",
          after: " sushi.",
          options: ["did like", "do like", "liked"],
          correctAnswer: "liked",
          hint: HINT,
          explanation: "Isso aí! Sem do → liked.",
          correction: "Quase! Sem do → **liked**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Can you help me?” → She asked if I ",
          after: " help her.",
          answer: "could",
          hint: HINT,
          explanation: "Isso! can → could.",
          correction: "A resposta é **could**. can → could.",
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
            ["“Are you OK?”", "She asked if I was OK."],
            ["“Do you smoke?”", "She asked if I smoked."],
            ["“Have you eaten?”", "She asked if I had eaten."],
            ["“Will you come?”", "She asked if I would come."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the direct speech, then the reported speech.",
          hint: HINT,
          explanation: "Mandou bem! Perguntas sim/não.",
          correction: "Esse par não combina. “Are you OK?” = She asked if I was OK. · “Do you smoke?” = She asked if I smoked. · “Have you eaten?” = She asked if I had eaten. · “Will you come?” = She asked if I would come..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He asked me if I had a car.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm266S5.mp3"),
          options: [
            "He asked me if I have a car.",
            "He asked me if I had a map.",
            "He asked me if I had a car.",
          ],
          correctAnswer: "He asked me if I had a car.",
          hint: "Escute had / have e car / map.",
          explanation: "Ótimo ouvido! “He asked me if I had a car.”",
          correction: "A frase é **He asked me if I had a car.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela perguntou se eu estava cansado.",
          answer: ["She", "asked", "if", "I", "was", "tired"],
          bank: ["She", "asked", "if", "I", "was", "tired", "am", "that"],
          hint: HINT,
          explanation: "Perfeito! “She asked if I was tired.” asked if + afirmativa.",
          correction: "O certo é **She asked if I was tired.** asked if + afirmativa.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Is it expensive?” → I asked ",
          after: " it was expensive.",
          options: ["whether", "that", "what"],
          correctAnswer: "whether",
          hint: HINT,
          explanation: "Isso aí! Sim/não → whether (= if).",
          correction: "Quase! Sim/não → **whether** (= if).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“Did you see the game?” → He asked if I had ",
          after: " (see) the game.",
          answer: "seen",
          hint: HINT,
          explanation: "Isso! had + seen.",
          correction: "A resposta é **seen**. had + seen.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The receptionist asked if we had a reservation.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm266S9.mp3"),
          options: [
            "The receptionist asked if we had a passport.",
            "The receptionist asked if we had a reservation.",
            "The receptionist asked when we had a reservation.",
          ],
          correctAnswer: "The receptionist asked if we had a reservation.",
          hint: "Escute reservation / passport e if / when.",
          explanation: "Ótimo ouvido! “The receptionist asked if we had a reservation.”",
          correction: "A frase é **The receptionist asked if we had a reservation.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“Do you speak English?” → She asked me if I ",
          after: " English.",
          options: ["spoke", "speak", "did speak"],
          correctAnswer: "spoke",
          hint: HINT,
          explanation: "Isso aí! → spoke. Lição completa! 🎉",
          correction: "Quase! → **spoke**.",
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

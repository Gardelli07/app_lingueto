import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 5 (Modals): Sets 12–15.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "can / could / be able to (habilidade) · must / have to / mustn't / don't have to (obrigação) · should (conselho) · must / might / can't (dedução) · should have / must have / could have (passado).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " smoke here. It's forbidden.",
          options: ["don't have to", "mustn't", "shouldn't have"],
          correctAnswer: "mustn't",
          hint: HINT,
          explanation: "Isso aí! Proibido → mustn't.",
          correction: "Quase! Proibido → **mustn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He's not answering. He ",
          after: " be asleep.",
          options: ["must", "can", "should have"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Dedução → must.",
          correction: "Quase! Dedução → **must**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You ",
          after: " see a doctor. (conselho)",
          answer: "should",
          hint: HINT,
          explanation: "Isso! should.",
          correction: "A resposta é **should**. should.",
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
            ["can't", "impossível (dedução)"],
            ["don't have to", "não precisa"],
            ["should have", "deveria ter"],
            ["might", "talvez"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a modal, then its meaning.",
          hint: HINT,
          explanation: "Mandou bem! Modais.",
          correction: "Esse par não combina. can't = impossível (dedução) · don't have to = não precisa · should have = deveria ter · might = talvez.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You should have told me earlier.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm345S5.mp3"),
          options: [
            "You could have told me earlier.",
            "You should have told me earlier.",
            "You should have told me later.",
          ],
          correctAnswer: "You should have told me earlier.",
          hint: "Escute should / could e earlier / later.",
          explanation: "Ótimo ouvido! “You should have told me earlier.”",
          correction: "A frase é **You should have told me earlier.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu consegui encontrar o hotel.",
          answer: ["I", "managed", "to", "find", "the", "hotel"],
          bank: ["I", "managed", "to", "find", "the", "hotel", "could", "finding"],
          hint: HINT,
          explanation: "Perfeito! “I managed to find the hotel.” managed to.",
          correction: "O certo é **I managed to find the hotel.** managed to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That ",
          after: " be Paul. He's in Japan.",
          options: ["must", "might", "can't"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Impossível → can't.",
          correction: "Quase! Impossível → **can't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She must have ",
          after: " (forget) about the meeting.",
          answer: "forgotten",
          hint: HINT,
          explanation: "Isso! must have + forgotten.",
          correction: "A resposta é **forgotten**. must have + forgotten.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Are we allowed to take photos here?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm345S9.mp3"),
          options: [
            "Are we able to take photos here?",
            "Are we allowed to take photos here?",
            "Are we allowed to take videos here?",
          ],
          correctAnswer: "Are we allowed to take photos here?",
          hint: "Escute allowed / able e photos / videos.",
          explanation: "Ótimo ouvido! “Are we allowed to take photos here?”",
          correction: "A frase é **Are we allowed to take photos here?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's free. You ",
          after: " pay.",
          options: ["don't have to", "mustn't", "can't"],
          correctAnswer: "don't have to",
          hint: HINT,
          explanation: "Isso aí! Não precisa → don't have to. Lição completa! 🎉",
          correction: "Quase! Não precisa → **don't have to**.",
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

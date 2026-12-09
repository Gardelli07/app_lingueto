import createLessonScreen from "../../LessonScreen";

// Question tags & indirect questions (B1-B2), aula 4 (Indirect questions): Could you tell me…? + ordem afirmativa.
// Set 33 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pergunta indireta (mais educada)**: Could you tell me / Do you know + wh- + sujeito + verbo (ordem de afirmação, sem do/does/did): Where is the station? → Could you tell me where the station is?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Could you tell me where the station ",
          after: "?",
          options: ["is", "is it", "does"],
          correctAnswer: "is",
          hint: HINT,
          explanation: "Isso aí! Ordem afirmativa → the station is.",
          correction: "Quase! Ordem afirmativa → the station **is**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Do you know what time ",
          after: "?",
          options: ["the store opens", "does the store open", "opens the store"],
          correctAnswer: "the store opens",
          hint: HINT,
          explanation: "Isso aí! Ordem afirmativa → the store opens.",
          correction: "Quase! Ordem afirmativa → **the store opens**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Can you tell me how much this ",
          after: " (cost)? (presente)",
          answer: "costs",
          hint: HINT,
          explanation: "Isso! this costs.",
          correction: "A resposta é **costs**. this costs.",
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
            ["Where is the bank?", "Could you tell me where the bank is?"],
            ["What time is it?", "Do you know what time it is?"],
            ["How much is it?", "Can you tell me how much it is?"],
            ["When does it open?", "Do you know when it opens?"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the direct question, then the indirect one.",
          hint: HINT,
          explanation: "Mandou bem! Direta → indireta.",
          correction: "Esse par não combina. Where is the bank? = Could you tell me where the bank is? · What time is it? = Do you know what time it is? · How much is it? = Can you tell me how much it is? · When does it open? = Do you know when it opens?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Could you tell me where the restrooms are?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm337S5.mp3"),
          options: [
            "Could you tell me where are the restrooms?",
            "Could you tell me where the elevators are?",
            "Could you tell me where the restrooms are?",
          ],
          correctAnswer: "Could you tell me where the restrooms are?",
          hint: "Escute a ordem e restrooms / elevators.",
          explanation: "Ótimo ouvido! “Could you tell me where the restrooms are?”",
          correction: "A frase é **Could you tell me where the restrooms are?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você sabe onde ele mora?",
          answer: ["Do", "you", "know", "where", "he", "lives"],
          bank: ["Do", "you", "know", "where", "he", "lives", "does", "live"],
          hint: HINT,
          explanation: "Perfeito! “Do you know where he lives?” Ordem afirmativa.",
          correction: "O certo é **Do you know where he lives?** Ordem afirmativa.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wonder why she ",
          after: " so upset.",
          options: ["is she", "is", "does"],
          correctAnswer: "is",
          hint: HINT,
          explanation: "Isso aí! Ordem afirmativa → she is.",
          correction: "Quase! Ordem afirmativa → she **is**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Do you know what time the bus ",
          after: " (leave)? (presente)",
          answer: "leaves",
          hint: HINT,
          explanation: "Isso! the bus leaves.",
          correction: "A resposta é **leaves**. the bus leaves.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Can you tell me how I can get to the airport?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm337S9.mp3"),
          options: [
            "Can you tell me how I can get to the airport?",
            "Can you tell me how can I get to the airport?",
            "Can you tell me how I can get to the beach?",
          ],
          correctAnswer: "Can you tell me how I can get to the airport?",
          hint: "Escute a ordem e airport / beach.",
          explanation: "Ótimo ouvido! “Can you tell me how I can get to the airport?”",
          correction: "A frase é **Can you tell me how I can get to the airport?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Could you tell me what your name ",
          after: "?",
          options: ["is it", "is", "are"],
          correctAnswer: "is",
          hint: HINT,
          explanation: "Isso aí! → your name is. Lição completa! 🎉",
          correction: "Quase! → your name **is**.",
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

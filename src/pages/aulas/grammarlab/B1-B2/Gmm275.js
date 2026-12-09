import createLessonScreen from "../../LessonScreen";

// Defining relative clauses (B1-B2), aula 4 (Whose): posse.
// Set 24 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**whose = cujo / de quem (posse)**: That's the man whose car was stolen. (= o carro dele foi roubado)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That's the man ",
          after: " car was stolen.",
          options: ["who", "whose", "which"],
          correctAnswer: "whose",
          hint: HINT,
          explanation: "Isso aí! Posse → whose.",
          correction: "Quase! Posse → **whose**.",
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
          after: " father is a pilot.",
          options: ["who", "who's", "whose"],
          correctAnswer: "whose",
          hint: HINT,
          explanation: "Isso aí! Posse → whose.",
          correction: "Quase! Posse → **whose**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She's the singer ",
          after: " songs are always on the radio.",
          answer: "whose",
          hint: HINT,
          explanation: "Isso! Posse → whose.",
          correction: "A resposta é **whose**. Posse → whose.",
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
            ["the boy whose dog", "o menino cujo cachorro"],
            ["the woman whose bag", "a mulher cuja bolsa"],
            ["the family whose house", "a família cuja casa"],
            ["the man who", "o homem que"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Whose.",
          correction: "Esse par não combina. the boy whose dog = o menino cujo cachorro · the woman whose bag = a mulher cuja bolsa · the family whose house = a família cuja casa · the man who = o homem que.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "That's the girl whose phone I found.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm275S5.mp3"),
          options: [
            "That's the girl whose phone I found.",
            "That's the girl whose bag I found.",
            "That's the girl who found my phone.",
          ],
          correctAnswer: "That's the girl whose phone I found.",
          hint: "Escute phone / bag e whose / who.",
          explanation: "Ótimo ouvido! “That's the girl whose phone I found.”",
          correction: "A frase é **That's the girl whose phone I found.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Essa é a mulher cujo filho é médico.",
          answer: ["That's", "the", "woman", "whose", "son", "is", "a", "doctor"],
          bank: [
            "That's",
            "the",
            "woman",
            "whose",
            "son",
            "is",
            "a",
            "doctor",
            "who",
            "who's",
          ],
          hint: HINT,
          explanation: "Perfeito! “That's the woman whose son is a doctor.” Posse → whose.",
          correction: "O certo é **That's the woman whose son is a doctor.** Posse → whose.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The company ",
          after: " products we sell is American.",
          options: ["which", "whose", "who"],
          correctAnswer: "whose",
          hint: HINT,
          explanation: "Isso aí! Posse → whose.",
          correction: "Quase! Posse → **whose**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Is that the student ",
          after: " essay won the prize?",
          answer: "whose",
          hint: HINT,
          explanation: "Isso! Posse → whose.",
          correction: "A resposta é **whose**. Posse → whose.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I met a man whose wife is from Brazil.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm275S9.mp3"),
          options: [
            "I met a man whose wife is from Portugal.",
            "I met a man who is from Brazil.",
            "I met a man whose wife is from Brazil.",
          ],
          correctAnswer: "I met a man whose wife is from Brazil.",
          hint: "Escute Brazil / Portugal e whose / who.",
          explanation: "Ótimo ouvido! “I met a man whose wife is from Brazil.”",
          correction: "A frase é **I met a man whose wife is from Brazil.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The neighbours ",
          after: " dog barks all night are on vacation.",
          options: ["whose", "who", "which"],
          correctAnswer: "whose",
          hint: HINT,
          explanation: "Isso aí! Posse → whose. Lição completa! 🎉",
          correction: "Quase! Posse → **whose**.",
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

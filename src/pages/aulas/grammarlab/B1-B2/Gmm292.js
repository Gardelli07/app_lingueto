import createLessonScreen from "../../LessonScreen";

// Verb patterns (B1-B2), aula 1 (Want / would like + someone + to): querer que alguém faça.
// Set 27 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "want / would like + pessoa + to + verbo = querer que alguém faça: I want you to stay. (não ~~I want that you stay~~)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I want you ",
          after: ".",
          options: ["stay", "to stay", "staying"],
          correctAnswer: "to stay",
          hint: HINT,
          explanation: "Isso aí! want + you + to stay.",
          correction: "Quase! want + you + **to stay**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She'd like her son ",
          after: " a doctor.",
          options: ["becoming", "become", "to become"],
          correctAnswer: "to become",
          hint: HINT,
          explanation: "Isso aí! would like + pessoa + to.",
          correction: "Quase! would like + pessoa + to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Do you want me ",
          after: " (come) with you?",
          answer: "to come",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! want + me + to come.",
          correction: "A resposta é **to come**. want + me + to come.",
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
            ["I want you to help.", "Quero que você ajude."],
            ["She wants me to call.", "Ela quer que eu ligue."],
            ["We'd like them to stay.", "Gostaríamos que eles ficassem."],
            ["Do you want me to drive?", "Quer que eu dirija?"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Want + pessoa + to.",
          correction: "Esse par não combina. I want you to help. = Quero que você ajude. · She wants me to call. = Ela quer que eu ligue. · We'd like them to stay. = Gostaríamos que eles ficassem. · Do you want me to drive? = Quer que eu dirija?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My parents want me to study medicine.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm292S5.mp3"),
          options: [
            "My parents want me to study medicine.",
            "My parents want me to study law.",
            "My parents want to study medicine.",
          ],
          correctAnswer: "My parents want me to study medicine.",
          hint: "Escute medicine / law e want me to / want to.",
          explanation: "Ótimo ouvido! “My parents want me to study medicine.”",
          correction: "A frase é **My parents want me to study medicine.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu quero que você seja feliz.",
          answer: ["I", "want", "you", "to", "be", "happy"],
          bank: ["I", "want", "you", "to", "be", "happy", "that", "are"],
          hint: HINT,
          explanation: "Perfeito! “I want you to be happy.” want + you + to.",
          correction: "O certo é **I want you to be happy.** want + you + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Would you like ",
          after: " to open the window?",
          options: ["that I", "I", "me"],
          correctAnswer: "me",
          hint: HINT,
          explanation: "Isso aí! would like + me + to.",
          correction: "Quase! would like + **me** + to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The manager wants us ",
          after: " (finish) by Friday.",
          answer: "to finish",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! to finish.",
          correction: "A resposta é **to finish**. to finish.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Do you want me to pick you up at the airport?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm292S9.mp3"),
          options: [
            "Do you want me to pick you up at the hotel?",
            "Do you want me to pick you up at the airport?",
            "Do you want to pick me up at the airport?",
          ],
          correctAnswer: "Do you want me to pick you up at the airport?",
          hint: "Escute airport / hotel e quem vai buscar.",
          explanation: "Ótimo ouvido! “Do you want me to pick you up at the airport?”",
          correction: "A frase é **Do you want me to pick you up at the airport?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I don't want ",
          after: " worry about me.",
          options: ["that you", "you to", "you"],
          correctAnswer: "you to",
          hint: HINT,
          explanation: "Isso aí! want + you to. Lição completa! 🎉",
          correction: "Quase! want + **you to**.",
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

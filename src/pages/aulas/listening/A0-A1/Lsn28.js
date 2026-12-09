import createLessonScreen from "../../LessonScreen";

// Hotel (A0-A1), aula 2 (Calling reception). Set 6 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o problema?",
          lines: [
            { who: "Receptionist", speaker: 0, text: "Front desk, how can I help you?" },
            { who: "Mark", speaker: 1, text: "Hi, this is room 305. There are no towels in my bathroom." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn28S1.mp3"),
          options: ["There are no towels.", "There is no water.", "There is no TV."],
          correctAnswer: "There are no towels.",
          hint: "Ele fala do banheiro.",
          explanation: "Isso! **No towels** = sem toalhas.",
          correction: "A resposta é **There are no towels.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Receptionist",
          say: "Front desk, how can I help you?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn28S2.mp3"),
          options: ["I'm fine, thanks.", "Room service is good.", "Hi, I need an extra pillow."],
          correctAnswer: "Hi, I need an extra pillow.",
          hint: "Ela atende e oferece ajuda.",
          explanation: "Peça o que precisa: **I need an extra pillow**.",
          correction: "The best reply is **“Hi, I need an extra pillow.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can I have a wake-up call at six?",
          transcript: "Can I have a **wake**-up call at six?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn28S3.mp3"),
          options: ["walk", "wake", "week"],
          correctAnswer: "wake",
          hint: "É o pedido para ligar e acordar o hóspede.",
          explanation: "**Wake-up call** = ligação para despertar.",
          correction: "You heard: “Can I have a **wake**-up call at six?”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que horas o serviço de quarto chega?",
          lines: [
            { who: "Mark", speaker: 0, text: "Can I order room service?" },
            { who: "Receptionist", speaker: 1, text: "Sure. Your food arrives in twenty minutes." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn28S4.mp3"),
          options: ["In twenty minutes.", "In twelve minutes.", "In two minutes."],
          correctAnswer: "In twenty minutes.",
          hint: "Ouça o número de minutos.",
          explanation: "Isso! **Twenty minutes**.",
          correction: "A resposta é **In twenty minutes.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Receptionist",
          say: "Is there anything else?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn28S5.mp3"),
          options: ["Yes, I'm in Room 305.", "It's very cold.", "No, that's all. Thank you!"],
          correctAnswer: "No, that's all. Thank you!",
          hint: "Ela pergunta se precisa de mais alguma coisa.",
          explanation: "**That's all** encerra a ligação com educação.",
          correction: "The best reply is **“No, that's all. Thank you!”**",
        },
      ],
    },
  },
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "I'll send someone up.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn28S6.mp3"),
          options: [
            "I'll send someone out.",
            "I'll send someone up.",
            "I'll spend some time up.",
          ],
          correctAnswer: "I'll send someone up.",
          hint: "Ela vai mandar alguém ao quarto.",
          explanation: "**Send someone up** = mandar alguém subir.",
          correction: "You heard: **“I'll send someone up.”**",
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
  storageKey: "@curso_progress_listening_A0-A1",
  nextRouteName: "Listening",
  screenName: "ListeningA0A1LessonScreen",
});

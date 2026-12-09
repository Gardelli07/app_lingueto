import createLessonScreen from "../../LessonScreen";

// Problems & complaints (A0-A1), aula 2 (A complaint call). Set 15 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Grace está ligando?",
          lines: [
            { who: "Agent", speaker: 0, text: "Thank you for calling. How can I help?" },
            { who: "Grace", speaker: 1, text: "My new laptop doesn't turn on." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn73S1.mp3"),
          options: [
            "Her laptop doesn't turn on.",
            "She wants a new phone.",
            "She wants to pay a bill.",
          ],
          correctAnswer: "Her laptop doesn't turn on.",
          hint: "Ouça a palavra depois de My new.",
          explanation: "Isso! O **notebook não liga**.",
          correction: "A resposta é **Her laptop doesn't turn on.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Agent",
          say: "When did you buy it?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn73S2.mp3"),
          options: ["At the store.", "It's a laptop.", "Last week."],
          correctAnswer: "Last week.",
          hint: "Ele quer uma data.",
          explanation: "**Last week** = semana passada.",
          correction: "The best reply is **“Last week.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can I have your order number?",
          transcript: "Can I have your **order** number?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn73S3.mp3"),
          options: ["older", "order", "other"],
          correctAnswer: "order",
          hint: "É o número do pedido.",
          explanation: "**Order number** = número do pedido.",
          correction: "You heard: “Can I have your **order** number?”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a loja vai fazer?",
          lines: [
            { who: "Agent", speaker: 0, text: "We can send you a new one." },
            { who: "Grace", speaker: 1, text: "Great, thank you!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn73S4.mp3"),
          options: ["Send a new laptop.", "Fix the laptop.", "Give her money back."],
          correctAnswer: "Send a new laptop.",
          hint: "Ouça o verbo send.",
          explanation: "Isso! Vão **mandar um novo**.",
          correction: "A resposta é **Send a new laptop.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Agent",
          say: "Sorry for the trouble.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn73S5.mp3"),
          options: ["Yes, it's trouble.", "I'm Grace.", "That's OK. Thanks for your help."],
          correctAnswer: "That's OK. Thanks for your help.",
          hint: "Ele pede desculpas.",
          explanation: "**Thanks for your help** encerra bem.",
          correction: "The best reply is **“That's OK. Thanks for your help.”**",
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
          say: "I want to speak to a manager.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn73S6.mp3"),
          options: [
            "I want to speak to the manager now.",
            "I want to speak to a manager.",
            "I want to speak to a mailman.",
          ],
          correctAnswer: "I want to speak to a manager.",
          hint: "Ela quer falar com alguém superior.",
          explanation: "**Manager** = gerente.",
          correction: "You heard: **“I want to speak to a manager.”**",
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

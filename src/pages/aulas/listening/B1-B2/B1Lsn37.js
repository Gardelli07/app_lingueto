import createLessonScreen from "../../LessonScreen";

// Team meeting (B1-B2), aula 2 (Who does what). Set 8 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que é a conversa?",
          lines: [
            { who: "Manager", speaker: 0, text: "Raj, you'll handle the data, and Kim will do the design." },
            { who: "Raj", speaker: 1, text: "OK. And who's presenting to the client?" },
            { who: "Manager", speaker: 0, text: "I'll present, but I need you both there." },
            { who: "Raj", speaker: 1, text: "Got it." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn37S1.mp3"),
          options: ["Hiring someone.", "Celebrating a birthday.", "Dividing tasks."],
          correctAnswer: "Dividing tasks.",
          hint: "Ela diz quem faz o quê.",
          explanation: "Isso! Eles estão **dividindo as tarefas**.",
          correction: "A resposta é **Dividing tasks.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quem vai cuidar do design?",
          lines: [
            { who: "Manager", speaker: 0, text: "Raj, you'll handle the data, and Kim will do the design." },
            { who: "Raj", speaker: 1, text: "OK. And who's presenting to the client?" },
            { who: "Manager", speaker: 0, text: "I'll present, but I need you both there." },
            { who: "Raj", speaker: 1, text: "Got it." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn37S2.mp3"),
          options: ["Raj.", "Kim.", "The manager."],
          correctAnswer: "Kim.",
          hint: "Ouça o nome antes de will do the design.",
          explanation: "Isso! **Kim**.",
          correction: "A resposta é **Kim.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quem vai apresentar ao cliente?",
          lines: [
            { who: "Manager", speaker: 0, text: "Raj, you'll handle the data, and Kim will do the design." },
            { who: "Raj", speaker: 1, text: "OK. And who's presenting to the client?" },
            { who: "Manager", speaker: 0, text: "I'll present, but I need you both there." },
            { who: "Raj", speaker: 1, text: "Got it." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn37S3.mp3"),
          options: ["The manager.", "Kim.", "Raj."],
          correctAnswer: "The manager.",
          hint: "Ouça I'll present.",
          explanation: "Isso! **A gerente** vai apresentar.",
          correction: "A resposta é **The manager.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Manager",
          say: "Does everyone know what to do?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn37S4.mp3"),
          options: ["Everyone is here.", "I know a manager.", "Yes, it's clear. Thanks."],
          correctAnswer: "Yes, it's clear. Thanks.",
          hint: "Ela confirma se todos entenderam.",
          explanation: "**It's clear** confirma.",
          correction: "The best reply is **“Yes, it's clear. Thanks.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You'll handle the data.",
          transcript: "You'll **handle** the data.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn37S5.mp3"),
          options: ["candle", "handle", "handled"],
          correctAnswer: "handle",
          hint: "Quer dizer cuidar de.",
          explanation: "**Handle** = cuidar de, lidar com.",
          correction: "You heard: “You'll **handle** the data.”",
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
          say: "I'll loop you in on the email.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn37S6.mp3"),
          options: [
            "I'll loop you in on the email.",
            "I'll let you in on the email.",
            "I'll look you in the email.",
          ],
          correctAnswer: "I'll loop you in on the email.",
          hint: "Loop in = incluir na conversa.",
          explanation: "**Loop you in** = te incluir.",
          correction: "You heard: **“I'll loop you in on the email.”**",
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

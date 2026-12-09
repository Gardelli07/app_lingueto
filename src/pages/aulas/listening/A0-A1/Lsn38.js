import createLessonScreen from "../../LessonScreen";

// At work (A0-A1), aula 2 (Customer service). Set 8 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a cliente quer?",
          lines: [
            { who: "Agent", speaker: 0, text: "Thank you for calling Fast Phone. How can I help?" },
            { who: "Kate", speaker: 1, text: "Hi, I want to change my plan." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn38S1.mp3"),
          options: ["To buy a phone.", "To cancel her plan.", "To change her plan."],
          correctAnswer: "To change her plan.",
          hint: "Ouça o verbo depois de I want to.",
          explanation: "Isso! **Change my plan** = mudar meu plano.",
          correction: "A resposta é **To change her plan.**",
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
          say: "Can I have your account name?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn38S2.mp3"),
          options: ["Yes, I have an account.", "Sure, it's Kate Miller.", "My plan is old."],
          correctAnswer: "Sure, it's Kate Miller.",
          hint: "Ele pede o nome da conta.",
          explanation: "Diga o nome: **It's Kate Miller**.",
          correction: "The best reply is **“Sure, it's Kate Miller.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please hold for a moment.",
          transcript: "Please **hold** for a moment.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn38S3.mp3"),
          options: ["hold", "old", "hole"],
          correctAnswer: "hold",
          hint: "Quer dizer aguardar na linha.",
          explanation: "**Please hold** = aguarde, por favor.",
          correction: "You heard: “Please **hold** for a moment.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto custa o novo plano?",
          lines: [
            { who: "Agent", speaker: 0, text: "The new plan is twenty-five dollars a month." },
            { who: "Kate", speaker: 1, text: "Perfect. I'll take it." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn38S4.mp3"),
          options: ["$52 a month.", "$25 a week.", "$25 a month."],
          correctAnswer: "$25 a month.",
          hint: "Ouça o número e o período.",
          explanation: "Isso! **Twenty-five dollars a month**.",
          correction: "A resposta é **$25 a month.**",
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
          say: "Is there anything else I can help you with?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn38S5.mp3"),
          options: ["Yes, it's twenty-five.", "No, that's all. Thanks!", "I'm on hold."],
          correctAnswer: "No, that's all. Thanks!",
          hint: "Ele oferece mais ajuda.",
          explanation: "**That's all. Thanks!** encerra a ligação.",
          correction: "The best reply is **“No, that's all. Thanks!”**",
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
          say: "Your call is important to us.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn38S6.mp3"),
          options: [
            "Your call is important to us.",
            "Your car is important to us.",
            "Your call is impossible for us.",
          ],
          correctAnswer: "Your call is important to us.",
          hint: "É a frase clássica de espera.",
          explanation: "**Your call is important to us** = Sua ligação é importante para nós.",
          correction: "You heard: **“Your call is important to us.”**",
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

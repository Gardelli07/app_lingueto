import createLessonScreen from "../../LessonScreen";

// Problems & complaints (A0-A1), aula 3 (Angry customer, calm employee). Set 15 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o cliente se sente?",
          lines: [
            { who: "Man", speaker: 0, text: "This is the third time I'm calling!" },
            { who: "Agent", speaker: 1, text: "I understand, sir. Let me help." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn74S1.mp3"),
          options: ["Happy.", "Nervous.", "Angry."],
          correctAnswer: "Angry.",
          hint: "Ouça o tom dele.",
          explanation: "Isso! Ele está **bravo**.",
          correction: "A resposta é **Angry.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a atendente responde?",
          lines: [
            { who: "Man", speaker: 0, text: "This is the third time I'm calling!" },
            { who: "Agent", speaker: 1, text: "I understand, sir. Let me help." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn74S2.mp3"),
          options: ["Angrily.", "Calmly.", "Sadly."],
          correctAnswer: "Calmly.",
          hint: "Ouça o tom dela.",
          explanation: "Isso! Ela responde com **calma**.",
          correction: "A resposta é **Calmly.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Grace quer dizer?",
          lines: [
            { who: "Agent", speaker: 0, text: "Your package is late again." },
            { who: "Grace", speaker: 1, text: "What a surprise." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn74S3.mp3"),
          options: ["She's not surprised at all.", "She's very surprised.", "She's happy."],
          correctAnswer: "She's not surprised at all.",
          hint: "Surprise com ironia.",
          explanation: "Isso! Foi irônico: **não é surpresa**.",
          correction: "A resposta é **She's not surprised at all.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Man",
          say: "My order is wrong!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn74S4.mp3"),
          options: ["Great!", "Your order is good.", "I'm so sorry. Let me fix it."],
          correctAnswer: "I'm so sorry. Let me fix it.",
          hint: "Ele está bravo com o pedido.",
          explanation: "Pedir desculpas e resolver acalma o cliente.",
          correction: "The best reply is **“I'm so sorry. Let me fix it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Grace",
          say: "Thank you so much for your help.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn74S5.mp3"),
          options: [
            "I'm angry.",
            "You're welcome! Have a nice day.",
            "Sorry for the trouble again.",
          ],
          correctAnswer: "You're welcome! Have a nice day.",
          hint: "Ela agradece aliviada.",
          explanation: "**You're welcome!** encerra bem.",
          correction: "The best reply is **“You're welcome! Have a nice day.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I understand, sir.",
          transcript: "I understand, **sir**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn74S6.mp3"),
          options: ["sir", "sure", "her"],
          correctAnswer: "sir",
          hint: "É um jeito educado de chamar um cliente homem.",
          explanation: "**Sir** = senhor. **I understand** = eu entendo.",
          correction: "You heard: “I understand, **sir**.”",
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

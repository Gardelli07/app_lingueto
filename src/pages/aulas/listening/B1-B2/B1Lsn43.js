import createLessonScreen from "../../LessonScreen";

// Customer service (B1-B2), aula 3 (Calm agent, angry client). Set 9 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o cliente se sente?",
          lines: [
            { who: "Client", speaker: 0, text: "This is the third time I'm calling about the same problem!" },
            { who: "Agent", speaker: 1, text: "I completely understand your frustration, sir." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn43S1.mp3"),
          options: ["Confused.", "Grateful.", "Angry."],
          correctAnswer: "Angry.",
          hint: "Ouça o tom e third time.",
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
          question: "Qual é a atitude da atendente?",
          lines: [
            { who: "Client", speaker: 0, text: "This is the third time I'm calling about the same problem!" },
            { who: "Agent", speaker: 1, text: "I completely understand your frustration, sir." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn43S2.mp3"),
          options: ["Impatient.", "Calm and empathetic.", "Sarcastic."],
          correctAnswer: "Calm and empathetic.",
          hint: "Ouça I completely understand.",
          explanation: "Isso! Ela é **calma e empática**.",
          correction: "A resposta é **Calm and empathetic.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o cliente quer dizer?",
          lines: [
            { who: "Agent", speaker: 0, text: "Your order will arrive in four to six weeks." },
            { who: "Client", speaker: 1, text: "Wonderful. Just in time for next year." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn43S3.mp3"),
          options: [
            "The delivery is too slow.",
            "The delivery is fast.",
            "He wants it next year.",
          ],
          correctAnswer: "The delivery is too slow.",
          hint: "Just in time for next year com ironia.",
          explanation: "Isso! Ele acha a entrega **lenta demais**.",
          correction: "A resposta é **The delivery is too slow.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Client",
          say: "I want to speak to your manager. Now.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn43S4.mp3"),
          options: [
            "No.",
            "I'm the manager's friend.",
            "I understand. Let me see if she's available.",
          ],
          correctAnswer: "I understand. Let me see if she's available.",
          hint: "Ele exige o gerente.",
          explanation: "Responder com calma e agir é profissional.",
          correction: "The best reply is **“I understand. Let me see if she's available.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Client",
          say: "Thank you, you've been really helpful.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn43S5.mp3"),
          options: ["Help is my name.", "My pleasure! Have a great day.", "You too, thank you."],
          correctAnswer: "My pleasure! Have a great day.",
          hint: "Ele agradece.",
          explanation: "**My pleasure** = foi um prazer.",
          correction: "The best reply is **“My pleasure! Have a great day.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm so sorry for the wait.",
          transcript: "I'm so sorry for the **wait**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn43S6.mp3"),
          options: ["wait", "wet", "what"],
          correctAnswer: "wait",
          hint: "É a espera.",
          explanation: "**Sorry for the wait** = desculpe a demora.",
          correction: "You heard: “I'm so sorry for the **wait**.”",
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

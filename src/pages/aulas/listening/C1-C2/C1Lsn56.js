import createLessonScreen from "../../LessonScreen";

// Customer escalations (C1-C2), aula 1 (Escalating to a manager). Set 12 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a cliente pede o gerente?",
          lines: [
            { who: "Customer", speaker: 0, text: "This is the fourth agent I've spoken to, and nobody can fix it." },
            { who: "Agent", speaker: 1, text: "I understand. I'm going to escalate this to my supervisor." },
            { who: "Customer", speaker: 0, text: "Thank you. Finally." },
            { who: "Agent", speaker: 1, text: "Please hold." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn56S1.mp3"),
          options: [
            "The agent was rude.",
            "She wants a job.",
            "She wants to buy more.",
            "Nobody has solved her problem.",
          ],
          correctAnswer: "Nobody has solved her problem.",
          hint: "Fourth agent e nobody can fix it.",
          explanation: "Isso! **Ninguém resolveu o problema**.",
          correction: "A resposta é **Nobody has solved her problem.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Supervisor",
          say: "I've read the notes. I'm so sorry about this.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn56S2.mp3"),
          options: [
            "Notes are read.",
            "I'm sorry too.",
            "OK, bye.",
            "I appreciate that. What can you do differently?",
          ],
          correctAnswer: "I appreciate that. What can you do differently?",
          hint: "O supervisor assume o caso.",
          explanation: "Agradecer e pedir uma solução concreta.",
          correction: "The best reply is **“I appreciate that. What can you do differently?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm going to escalate this.",
          transcript: "I'm going to **escalate** this.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn56S3.mp3"),
          options: ["escalator", "elevate", "escalate"],
          correctAnswer: "escalate",
          hint: "Escalate = encaminhar a um superior.",
          explanation: "**Escalate** = escalar para um superior.",
          correction: "You heard: “I'm going to **escalate** this.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o supervisor oferece?",
          lines: [
            { who: "Supervisor", speaker: 0, text: "I'll replace the device overnight and credit your account fifty dollars." },
            { who: "Customer", speaker: 1, text: "And a confirmation in writing?" },
            { who: "Supervisor", speaker: 0, text: "Absolutely. You'll get an email in ten minutes." },
            { who: "Customer", speaker: 1, text: "Thank you." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn56S4.mp3"),
          options: [
            "A full refund only.",
            "A replacement and a $50 credit.",
            "A discount next year.",
            "Nothing.",
          ],
          correctAnswer: "A replacement and a $50 credit.",
          hint: "Replace e credit.",
          explanation: "Isso! **Troca e crédito de 50 dólares**.",
          correction: "A resposta é **A replacement and a $50 credit.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Supervisor",
          say: "Is there anything else I can do?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn56S5.mp3"),
          options: [
            "No, that resolves it. Thank you for listening.",
            "Do more.",
            "Anything is a thing.",
            "Yes, everything.",
          ],
          correctAnswer: "No, that resolves it. Thank you for listening.",
          hint: "Ele encerra.",
          explanation: "Agradecer encerra bem.",
          correction: "The best reply is **“No, that resolves it. Thank you for listening.”**",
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
          say: "I'll personally follow up tomorrow.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn56S6.mp3"),
          options: [
            "I'll personally follow you tomorrow.",
            "I'll personally fall up tomorrow.",
            "I'll personally follow up tomorrow.",
            "I'll personally follow up today.",
          ],
          correctAnswer: "I'll personally follow up tomorrow.",
          hint: "Follow up = acompanhar.",
          explanation: "**Follow up** = dar retorno.",
          correction: "You heard: **“I'll personally follow up tomorrow.”**",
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

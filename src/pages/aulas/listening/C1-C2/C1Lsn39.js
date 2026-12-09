import createLessonScreen from "../../LessonScreen";

// Presenting & pitching (C1-C2), aula 4 (Confident vs evasive answers). Set 8 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o fundador responde?",
          lines: [
            { who: "Investor", speaker: 0, text: "What happens if a big player copies you?" },
            { who: "Founder", speaker: 1, text: "They might. But our contracts lock in our top partners for three years." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn39S1.mp3"),
          options: [
            "Confidently, with a concrete answer.",
            "Evasively.",
            "Angrily.",
            "Nervously.",
          ],
          correctAnswer: "Confidently, with a concrete answer.",
          hint: "Resposta direta com dado concreto.",
          explanation: "Isso! **Confiante** e concreto.",
          correction: "A resposta é **Confidently, with a concrete answer.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a cofundadora responde?",
          lines: [
            { who: "Investor", speaker: 0, text: "Are you profitable?" },
            { who: "Co-founder", speaker: 1, text: "Well, it depends on how you define profit, and, um, we're focused on growth right now." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn39S2.mp3"),
          options: ["Evasively.", "Confidently.", "Sarcastically.", "Happily."],
          correctAnswer: "Evasively.",
          hint: "It depends e um...",
          explanation: "Isso! **Evasiva**: ela foge da pergunta.",
          correction: "A resposta é **Evasively.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o investidor quer dizer?",
          lines: [
            { who: "Founder", speaker: 0, text: "Our projections show we'll be a billion-dollar company in two years." },
            { who: "Investor", speaker: 1, text: "Ambitious." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn39S3.mp3"),
          options: [
            "He's very impressed.",
            "He wants to invest now.",
            "He agrees completely.",
            "He doubts the projections.",
          ],
          correctAnswer: "He doubts the projections.",
          hint: "Uma palavra só, com tom seco.",
          explanation: "Isso! Ele **duvida** das projeções.",
          correction: "A resposta é **He doubts the projections.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Investor",
          say: "So you don't actually have paying customers yet?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn39S4.mp3"),
          options: [
            "Customers are coming.",
            "Yes, we don't.",
            "Not yet, but we have three signed pilots starting in March.",
            "Pay me first.",
          ],
          correctAnswer: "Not yet, but we have three signed pilots starting in March.",
          hint: "Ele aponta uma fraqueza.",
          explanation: "Admitir e mostrar avanço concreto é forte.",
          correction: "The best reply is **“Not yet, but we have three signed pilots starting in March.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Investor",
          say: "I like what I'm hearing.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn39S5.mp3"),
          options: [
            "I like it too.",
            "Thank you. Can we send you our data room?",
            "Hearing is good.",
            "What?",
          ],
          correctAnswer: "Thank you. Can we send you our data room?",
          hint: "Ele está interessado.",
          explanation: "Avançar para o próximo passo aproveita o momento.",
          correction: "The best reply is **“Thank you. Can we send you our data room?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That's a great question, and I'll be honest.",
          transcript: "That's a great question, and I'll be **honest**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn39S6.mp3"),
          options: ["honey", "hottest", "honest"],
          correctAnswer: "honest",
          hint: "Quer dizer sincero.",
          explanation: "**I'll be honest** = vou ser sincero.",
          correction: "You heard: “That's a great question, and I'll be **honest**.”",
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

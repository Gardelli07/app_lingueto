import createLessonScreen from "../../LessonScreen";

// Restaurants & complaints (B1-B2), aula 2 (The polite complaint). Set 13 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Chloe reclama?",
          lines: [
            { who: "Chloe", speaker: 0, text: "I'm sorry to be a pain, but my soup is a little cold. Could you warm it up?" },
            { who: "Waiter", speaker: 1, text: "Of course!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn62S1.mp3"),
          options: ["Angrily.", "Very politely.", "Sarcastically."],
          correctAnswer: "Very politely.",
          hint: "Ouça I'm sorry to be a pain.",
          explanation: "Isso! Muito **educada**.",
          correction: "A resposta é **Very politely.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o cliente da outra mesa reclama?",
          lines: [
            { who: "Man", speaker: 0, text: "This is disgusting. I'm not paying for this." },
            { who: "Waiter", speaker: 1, text: "Sir, please, let me get the manager." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn62S2.mp3"),
          options: ["Rudely.", "Politely.", "Happily."],
          correctAnswer: "Rudely.",
          hint: "Ele não usa please e ameaça não pagar.",
          explanation: "Isso! Bem **grosseiro**.",
          correction: "A resposta é **Rudely.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Chloe quer dizer?",
          lines: [
            { who: "Waiter", speaker: 0, text: "Sorry, we're out of the fish, the pasta and the soup." },
            { who: "Chloe", speaker: 1, text: "Great. What do you have, water?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn62S3.mp3"),
          options: [
            "She only wants water.",
            "She's happy.",
            "She's frustrated with the options.",
          ],
          correctAnswer: "She's frustrated with the options.",
          hint: "What do you have, water? com ironia.",
          explanation: "Isso! Ela está **frustrada**.",
          correction: "A resposta é **She's frustrated with the options.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waiter",
          say: "I'm so sorry. Let me take it off your bill.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn62S4.mp3"),
          options: ["Take the bill.", "That's very kind. Thank you.", "I'm sorry too."],
          correctAnswer: "That's very kind. Thank you.",
          hint: "Ele oferece tirar da conta.",
          explanation: "Agradecer a gentileza é o ideal.",
          correction: "The best reply is **“That's very kind. Thank you.”**",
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
          say: "Where's the manager?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn62S5.mp3"),
          options: ["She's on her way, sir.", "Managers are busy.", "I'm the customer."],
          correctAnswer: "She's on her way, sir.",
          hint: "Você é o garçom e o cliente está bravo.",
          explanation: "Responder com calma e informação é o certo.",
          correction: "The best reply is **“She's on her way, sir.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm sorry to be a pain.",
          transcript: "I'm sorry to be a **pain**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn62S6.mp3"),
          options: ["pen", "paint", "pain"],
          correctAnswer: "pain",
          hint: "Expressão: desculpe incomodar.",
          explanation: "**Sorry to be a pain** = desculpe a chatice.",
          correction: "You heard: “I'm sorry to be a **pain**.”",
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

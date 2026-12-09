import createLessonScreen from "../../LessonScreen";

// Café & restaurant (A0-A1), aula 4 (The grumpy waiter). Set 2 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o garçom está se sentindo?",
          lines: [
            { who: "Waiter", speaker: 0, text: "What do you want?" },
            { who: "Lisa", speaker: 1, text: "Um... a tea, please." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn10S1.mp3"),
          options: ["He's annoyed.", "He's happy.", "He's sad."],
          correctAnswer: "He's annoyed.",
          hint: "Ouça o tom de voz dele, não só as palavras.",
          explanation: "Isso! Ele fala de um jeito **irritado** (annoyed).",
          correction: "A resposta é **He's annoyed.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Lisa quer dizer?",
          lines: [
            { who: "Waiter", speaker: 0, text: "Is everything OK?" },
            { who: "Lisa", speaker: 1, text: "Oh, great. My soup is cold." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn10S2.mp3"),
          options: ["The soup is great.", "She wants more soup.", "The soup is bad."],
          correctAnswer: "The soup is bad.",
          hint: "Great com um tom irônico quer dizer o contrário.",
          explanation: "Isso! **Oh, great** foi irônico: a sopa está fria.",
          correction: "A resposta é **The soup is bad.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Lisa se sente no final?",
          lines: [
            { who: "Lisa", speaker: 0, text: "We're waiting for thirty minutes." },
            { who: "Waiter", speaker: 1, text: "Sorry, it's very busy today." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn10S3.mp3"),
          options: ["She's excited.", "She's tired of waiting.", "She's hungry for dessert."],
          correctAnswer: "She's tired of waiting.",
          hint: "O suspiro dela mostra o sentimento.",
          explanation: "Isso! O suspiro mostra que ela está **cansada de esperar**.",
          correction: "A resposta é **She's tired of waiting.**",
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
          say: "Are you ready to order?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn10S4.mp3"),
          options: ["Yes, the chicken, please.", "I'm ready for bed.", "No, I'm from Spain."],
          correctAnswer: "Yes, the chicken, please.",
          hint: "Ele quer o seu pedido.",
          explanation: "Mesmo com o garçom irritado, responda com o pedido.",
          correction: "The best reply is **“Yes, the chicken, please.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lisa",
          say: "This cake is amazing!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn10S5.mp3"),
          options: ["It's ten dollars.", "Yes, I'm late.", "I know! It's so good."],
          correctAnswer: "I know! It's so good.",
          hint: "Ela está elogiando o bolo.",
          explanation: "Concordar com **I know! It's so good** é natural.",
          correction: "The best reply is **“I know! It's so good.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Sorry, we're very busy today.",
          transcript: "Sorry, we're very **busy** today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn10S6.mp3"),
          options: ["bossy", "busy", "boy"],
          correctAnswer: "busy",
          hint: "Quer dizer que tem muita gente no lugar.",
          explanation: "**Busy** = cheio, ocupado.",
          correction: "You heard: “Sorry, we're very **busy** today.”",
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

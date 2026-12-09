import createLessonScreen from "../../LessonScreen";

// Parties (A0-A1), aula 4 (The surprise). Set 16 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Kate reage?",
          lines: [
            { who: "Everyone", speaker: 0, text: "Surprise!" },
            { who: "Kate", speaker: 1, text: "Oh my gosh! You guys!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn80S1.mp3"),
          options: ["Angry.", "Bored.", "Surprised and happy."],
          correctAnswer: "Surprised and happy.",
          hint: "Ouça a reação dela.",
          explanation: "Isso! Ela está **surpresa e feliz**.",
          correction: "A resposta é **Surprised and happy.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Tom fala?",
          lines: [
            { who: "Tom", speaker: 0, text: "Everybody hide! She's coming!" },
            { who: "Amy", speaker: 1, text: "Shh!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn80S2.mp3"),
          options: ["Bored.", "Nervous.", "Sad."],
          correctAnswer: "Nervous.",
          hint: "Ouça o tom e a pressa dele.",
          explanation: "Isso! Ele está **nervoso**.",
          correction: "A resposta é **Nervous.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Kate quer dizer?",
          lines: [
            { who: "Tom", speaker: 0, text: "Did you know about the party?" },
            { who: "Kate", speaker: 1, text: "No, I had no idea. Your car was outside." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn80S3.mp3"),
          options: ["She knew about the party.", "She didn't know.", "She didn't see the car."],
          correctAnswer: "She knew about the party.",
          hint: "Ela ironiza: o carro dele estava lá fora.",
          explanation: "Isso! Ela **já sabia** da festa.",
          correction: "A resposta é **She knew about the party.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Kate",
          say: "Is this all for me?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn80S4.mp3"),
          options: ["No, it's for Tom.", "It's a party.", "Yes! Happy birthday!"],
          correctAnswer: "Yes! Happy birthday!",
          hint: "Ela está feliz com a surpresa.",
          explanation: "**Yes! Happy birthday!** combina.",
          correction: "The best reply is **“Yes! Happy birthday!”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Tom",
          say: "Do you think she knows?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn80S5.mp3"),
          options: ["Yes, she's here.", "No way. She has no idea.", "I'm surprised."],
          correctAnswer: "No way. She has no idea.",
          hint: "Ele está preocupado.",
          explanation: "**No way** = de jeito nenhum. Isso tranquiliza.",
          correction: "The best reply is **“No way. She has no idea.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Everybody hide!",
          transcript: "Everybody **hide**!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn80S6.mp3"),
          options: ["hide", "ride", "high"],
          correctAnswer: "hide",
          hint: "Quer dizer esconder.",
          explanation: "**Hide** = esconder-se.",
          correction: "You heard: “Everybody **hide**!”",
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

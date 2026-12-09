import createLessonScreen from "../../LessonScreen";

// Moving abroad (B1-B2), aula 4 (Homesick vs excited). Set 15 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Bruna se sente?",
          lines: [
            { who: "Mom", speaker: 0, text: "How are you, filha?" },
            { who: "Bruna", speaker: 1, text: "I'm OK... I just miss you guys. It's my first birthday away from home." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn74S1.mp3"),
          options: ["Excited.", "Homesick.", "Angry."],
          correctAnswer: "Homesick.",
          hint: "Ouça o tom e I miss you guys.",
          explanation: "Isso! Ela está com **saudade de casa**.",
          correction: "A resposta é **Homesick.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Bruna se sente agora?",
          lines: [
            { who: "Friend", speaker: 0, text: "You got the job at the design studio!" },
            { who: "Bruna", speaker: 1, text: "Are you serious? This is a dream!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn74S2.mp3"),
          options: ["Excited.", "Homesick.", "Nervous."],
          correctAnswer: "Excited.",
          hint: "This is a dream!",
          explanation: "Isso! Ela está **animada**.",
          correction: "A resposta é **Excited.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Bruna quer dizer?",
          lines: [
            { who: "Friend", speaker: 0, text: "It's minus twenty today." },
            { who: "Bruna", speaker: 1, text: "Perfect beach weather." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn74S3.mp3"),
          options: ["She wants to go to the beach.", "It's warm.", "It's way too cold."],
          correctAnswer: "It's way too cold.",
          hint: "Beach weather com ironia.",
          explanation: "Isso! Está **frio demais**.",
          correction: "A resposta é **It's way too cold.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Bruna",
          say: "Sometimes I wonder if moving here was a mistake.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn74S4.mp3"),
          options: [
            "Yes, it was.",
            "That's normal. It gets easier, I promise.",
            "Mistakes are normal.",
          ],
          correctAnswer: "That's normal. It gets easier, I promise.",
          hint: "Ela está triste e insegura.",
          explanation: "Acolher e encorajar é a resposta certa.",
          correction: "The best reply is **“That's normal. It gets easier, I promise.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Bruna",
          say: "I just got my first paycheck!",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn74S5.mp3"),
          options: ["Congrats! Let's celebrate!", "Paychecks are paper.", "I'm sorry."],
          correctAnswer: "Congrats! Let's celebrate!",
          hint: "É uma boa notícia.",
          explanation: "Comemorar junto combina.",
          correction: "The best reply is **“Congrats! Let's celebrate!”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I miss you guys so much.",
          transcript: "I **miss** you guys so much.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn74S6.mp3"),
          options: ["mess", "mist", "miss"],
          correctAnswer: "miss",
          hint: "Quer dizer sentir falta.",
          explanation: "**Miss** = sentir falta.",
          correction: "You heard: “I **miss** you guys so much.”",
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

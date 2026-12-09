import createLessonScreen from "../../LessonScreen";

// Small talk (A0-A1), aula 4 (Polite vs rude). Set 12 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o homem fala?",
          lines: [
            { who: "Man", speaker: 0, text: "Move. You're in my way." },
            { who: "Lucy", speaker: 1, text: "Oh... sorry." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn60S1.mp3"),
          options: ["Polite.", "Rude.", "Funny."],
          correctAnswer: "Rude.",
          hint: "Ele não diz please nem excuse me.",
          explanation: "Isso! Ele foi **grosseiro**.",
          correction: "A resposta é **Rude.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Lucy fala?",
          lines: [
            { who: "Lucy", speaker: 0, text: "Excuse me, could you hold the door, please?" },
            { who: "Man", speaker: 1, text: "Sure." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn60S2.mp3"),
          options: ["Polite.", "Rude.", "Angry."],
          correctAnswer: "Polite.",
          hint: "Excuse me, could you e please.",
          explanation: "Isso! Ela foi muito **educada**.",
          correction: "A resposta é **Polite.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Paul quer dizer?",
          lines: [
            { who: "Linda", speaker: 0, text: "Sorry, I took your parking spot." },
            { who: "Paul", speaker: 1, text: "Oh, no problem at all." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn60S3.mp3"),
          options: ["He doesn't care.", "He's very happy.", "He's not happy about it."],
          correctAnswer: "He's not happy about it.",
          hint: "No problem com ironia.",
          explanation: "Isso! Ele **não gostou** nada.",
          correction: "A resposta é **He's not happy about it.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lucy",
          say: "Excuse me, is this your phone?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn60S4.mp3"),
          options: ["Move, please.", "Oh yes! Thank you so much!", "It's a phone."],
          correctAnswer: "Oh yes! Thank you so much!",
          hint: "Ela achou seu celular.",
          explanation: "Agradecer muito é o certo.",
          correction: "The best reply is **“Oh yes! Thank you so much!”**",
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
          say: "Hey! That's my seat!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn60S5.mp3"),
          options: ["Oh, sorry. I didn't know.", "Thank you!", "Have a nice day!"],
          correctAnswer: "Oh, sorry. I didn't know.",
          hint: "Ele fala de um jeito grosseiro, mas você estava no lugar dele.",
          explanation: "Pedir desculpas resolve a situação.",
          correction: "The best reply is **“Oh, sorry. I didn't know.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Could you hold the door, please?",
          transcript: "Could you hold the **door**, please?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn60S6.mp3"),
          options: ["dog", "four", "door"],
          correctAnswer: "door",
          hint: "É por onde você entra.",
          explanation: "**Hold the door** = segurar a porta.",
          correction: "You heard: “Could you hold the **door**, please?”",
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

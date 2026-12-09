import createLessonScreen from "../../LessonScreen";

// Free time & sports (A0-A1), aula 4 (Happy fans vs upset fans). Set 14 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Joe se sente?",
          lines: [
            { who: "Megan", speaker: 0, text: "We lost again." },
            { who: "Joe", speaker: 1, text: "Not again..." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn70S1.mp3"),
          options: ["Upset.", "Happy.", "Surprised."],
          correctAnswer: "Upset.",
          hint: "O suspiro dele mostra o sentimento.",
          explanation: "Isso! Ele está **chateado**.",
          correction: "A resposta é **Upset.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Megan se sente?",
          lines: [
            { who: "Joe", speaker: 0, text: "We won the championship!" },
            { who: "Megan", speaker: 1, text: "YES! We did it!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn70S2.mp3"),
          options: ["Angry.", "Tired.", "Very happy."],
          correctAnswer: "Very happy.",
          hint: "Ela grita de alegria.",
          explanation: "Isso! Ela está **muito feliz**.",
          correction: "A resposta é **Very happy.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Joe quer dizer?",
          lines: [
            { who: "Megan", speaker: 0, text: "Our goalkeeper missed the ball again." },
            { who: "Joe", speaker: 1, text: "Great job, buddy." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn70S3.mp3"),
          options: [
            "The goalkeeper played very well.",
            "The goalkeeper played badly.",
            "Joe is the goalkeeper.",
          ],
          correctAnswer: "The goalkeeper played badly.",
          hint: "Great job com ironia.",
          explanation: "Isso! Foi irônico: o goleiro **jogou mal**.",
          correction: "A resposta é **The goalkeeper played badly.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Megan",
          say: "We're in the final!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn70S4.mp3"),
          options: ["Amazing! I can't wait!", "Oh, I'm sorry.", "It's a final."],
          correctAnswer: "Amazing! I can't wait!",
          hint: "É uma notícia boa.",
          explanation: "**I can't wait!** combina com a empolgação.",
          correction: "The best reply is **“Amazing! I can't wait!”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Joe",
          say: "I don't want to talk about the game.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn70S5.mp3"),
          options: ["Great game, right?", "The score was 3 to 0!", "OK. Let's get some food."],
          correctAnswer: "OK. Let's get some food.",
          hint: "Ele está triste e não quer falar.",
          explanation: "Mudar de assunto é a reação gentil.",
          correction: "The best reply is **“OK. Let's get some food.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "What a terrible game!",
          transcript: "What a **terrible** game!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn70S6.mp3"),
          options: ["terrific", "terrible", "table"],
          correctAnswer: "terrible",
          hint: "Quer dizer péssimo.",
          explanation: "**Terrible** = péssimo.",
          correction: "You heard: “What a **terrible** game!”",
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

import createLessonScreen from "../../LessonScreen";

// At work (A0-A1), aula 1 (First day at the office). Set 8 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o trabalho da Emma?",
          lines: [
            { who: "Mr. Lee", speaker: 0, text: "Welcome, Emma! You're our new designer." },
            { who: "Emma", speaker: 1, text: "Thank you! I'm very excited." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn37S1.mp3"),
          options: ["Designer.", "Doctor.", "Driver."],
          correctAnswer: "Designer.",
          hint: "Ouça a palavra depois de new.",
          explanation: "Isso! Ela é a nova **designer**.",
          correction: "A resposta é **Designer.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "This is your desk, next to the window.",
          transcript: "This is your **desk**, next to the window.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn37S2.mp3"),
          options: ["disk", "dress", "desk"],
          correctAnswer: "desk",
          hint: "É a mesa de trabalho.",
          explanation: "**Desk** = mesa de trabalho.",
          correction: "You heard: “This is your **desk**, next to the window.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mr. Lee",
          say: "Do you have any questions?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn37S3.mp3"),
          options: ["Yes, I'm the designer.", "Yes. What time is lunch?", "No, it's my desk."],
          correctAnswer: "Yes. What time is lunch?",
          hint: "Ele oferece tirar dúvidas.",
          explanation: "Fazer uma pergunta é a resposta natural.",
          correction: "The best reply is **“Yes. What time is lunch?”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Onde eles estão?",
          lines: [
            { who: "Mr. Lee", speaker: 0, text: "This is the meeting room, and that's the printer." },
            { who: "Emma", speaker: 1, text: "OK. And where's the kitchen?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn37S4.mp3"),
          options: ["In an office.", "In a school.", "In a store."],
          correctAnswer: "In an office.",
          hint: "Sala de reunião e impressora.",
          explanation: "Exato! Num **escritório**.",
          correction: "A resposta é **In an office.**",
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
          say: "Lunch is at twelve thirty.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn37S5.mp3"),
          options: [
            "Lunch is at twelve thirteen.",
            "Lunch is at two thirty.",
            "Lunch is at twelve thirty.",
          ],
          correctAnswer: "Lunch is at twelve thirty.",
          hint: "Ouça o horário inteiro.",
          explanation: "**Twelve thirty** = 12h30.",
          correction: "You heard: **“Lunch is at twelve thirty.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to love the team.",
          real: "You're gonna love the team.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn37S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn37S6R.mp3"),
          options: [
            "You're going to meet the team.",
            "You're going to love the team.",
            "You love the team.",
          ],
          correctAnswer: "You're going to love the team.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“You're going to love the team.”**",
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

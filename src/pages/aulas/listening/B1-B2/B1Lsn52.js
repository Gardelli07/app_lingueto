import createLessonScreen from "../../LessonScreen";

// Courses & school (B1-B2), aula 2 (Schedules and grades). Set 11 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Classes are Tuesdays and Thursdays at six thirty.",
          transcript: "Classes are Tuesdays and Thursdays at six **thirty**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn52S1.mp3"),
          options: ["thirteen", "dirty", "thirty"],
          correctAnswer: "thirty",
          hint: "É o horário.",
          explanation: "**Six thirty** = 18h30.",
          correction: "You heard: “Classes are Tuesdays and Thursdays at six **thirty**.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You need seventy to pass.",
          transcript: "You need **seventy** to pass.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn52S2.mp3"),
          options: ["seventeen", "seventy", "seven"],
          correctAnswer: "seventy",
          hint: "É a nota mínima.",
          explanation: "**Seventy** = setenta.",
          correction: "You heard: “You need **seventy** to pass.”",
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
          say: "I got eighty-eight on the test.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn52S3.mp3"),
          options: [
            "I got eighty-eight on the test.",
            "I got eighty-three on the test.",
            "I got eighty-eight on the text.",
          ],
          correctAnswer: "I got eighty-eight on the test.",
          hint: "Ouça os dois números.",
          explanation: "**Eighty-eight** = 88.",
          correction: "You heard: **“I got eighty-eight on the test.”**",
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
          say: "The final exam is on December fourteenth.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn52S4.mp3"),
          options: [
            "The final exam is on December fortieth.",
            "The final exam is on December fourth.",
            "The final exam is on December fourteenth.",
          ],
          correctAnswer: "The final exam is on December fourteenth.",
          hint: "Ouça a data.",
          explanation: "**Fourteenth** = dia 14.",
          correction: "You heard: **“The final exam is on December fourteenth.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto vale o projeto final?",
          lines: [
            { who: "Teacher", speaker: 0, text: "The final project is worth forty percent of your grade." },
            { who: "Victor", speaker: 1, text: "And the exam?" },
            { who: "Teacher", speaker: 0, text: "Thirty percent. The rest is participation." },
            { who: "Victor", speaker: 1, text: "Got it." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn52S5.mp3"),
          options: ["Thirty percent.", "Forty percent.", "Fourteen percent."],
          correctAnswer: "Forty percent.",
          hint: "Ouça worth.",
          explanation: "Isso! **Forty percent**.",
          correction: "A resposta é **Forty percent.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Victor",
          say: "How many classes can I miss?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn52S6.mp3"),
          options: [
            "Up to three without losing points.",
            "I missed three.",
            "Classes are good.",
          ],
          correctAnswer: "Up to three without losing points.",
          hint: "Ele pergunta o limite de faltas.",
          explanation: "Dar o número exato responde.",
          correction: "The best reply is **“Up to three without losing points.”**",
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

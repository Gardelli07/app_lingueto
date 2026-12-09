import createLessonScreen from "../../LessonScreen";

// Review (B1-B2), aula 5 (Final review of the B1-B2 course). Set 16 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Bruna conquistou?",
          lines: [
            { who: "Mom", speaker: 0, text: "So, how does it feel? One year in Canada!" },
            { who: "Bruna", speaker: 1, text: "Honestly? Like home. I have a job, friends, and I even like the snow now." },
            { who: "Mom", speaker: 0, text: "I'm so proud of you." },
            { who: "Bruna", speaker: 1, text: "Thanks, Mom." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn80S1.mp3"),
          options: [
            "She's moving back to Brazil.",
            "A job, friends, and a new home.",
            "She lost her job.",
          ],
          correctAnswer: "A job, friends, and a new home.",
          hint: "Ouça a lista da Bruna.",
          explanation: "Isso! **Trabalho, amigos e um novo lar**.",
          correction: "A resposta é **A job, friends, and a new home.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's been a long journey.",
          transcript: "It's been a long **journey**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn80S2.mp3"),
          options: ["journey", "jury", "journal"],
          correctAnswer: "journey",
          hint: "É a jornada.",
          explanation: "**Journey** = jornada.",
          correction: "You heard: “It's been a long **journey**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mom",
          say: "Would you do it all again?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn80S3.mp3"),
          options: ["Again is a word.", "I did it.", "In a heartbeat."],
          correctAnswer: "In a heartbeat.",
          hint: "Ela pergunta se você faria de novo.",
          explanation: "**In a heartbeat** = sem pensar duas vezes.",
          correction: "The best reply is **“In a heartbeat.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to miss this class.",
          real: "I'm gonna miss this class.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn80S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn80S4R.mp3"),
          options: [
            "I'm going to miss this glass.",
            "I'm going to miss this class.",
            "I missed this class.",
          ],
          correctAnswer: "I'm going to miss this class.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna = going to.",
          explanation: "Parabéns! Você terminou o B1-B2.",
          correction: "You heard: **“I'm going to miss this class.”**",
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
          say: "I've come a long way.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn80S5.mp3"),
          options: ["I've come a long way.", "I've come a long day.", "I've gone a long way."],
          correctAnswer: "I've come a long way.",
          hint: "Expressão: progredi muito.",
          explanation: "**Come a long way** = progredir muito.",
          correction: "You heard: **“I've come a long way.”**",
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
          question: "O que está acontecendo?",
          lines: [
            { who: "Teacher", speaker: 0, text: "Congratulations, everyone. You've all passed the B2 level!" },
            { who: "Student", speaker: 1, text: "Yes! Finally!" },
            { who: "Teacher", speaker: 0, text: "See you in C1?" },
            { who: "Student", speaker: 1, text: "Definitely!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn80S6.mp3"),
          options: [
            "Students failed the course.",
            "A new course is starting today.",
            "Students finished the B2 level.",
          ],
          correctAnswer: "Students finished the B2 level.",
          hint: "You've all passed.",
          explanation: "Isso! Eles **terminaram o B2**. E você também!",
          correction: "A resposta é **Students finished the B2 level.**",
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

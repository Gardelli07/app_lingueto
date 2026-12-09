import createLessonScreen from "../../LessonScreen";

// Final review (C1-C2), aula 5 (Final review of the C1-C2 course). Set 16 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Bruna resume a jornada dela com o inglês?",
          lines: [
            { who: "Interviewer", speaker: 0, text: "How did you get to this level of English?" },
            { who: "Bruna", speaker: 1, text: "Years of listening to real people, not just textbooks. Podcasts, films, even arguments on the bus." },
            { who: "Interviewer", speaker: 0, text: "The bus?" },
            { who: "Bruna", speaker: 1, text: "Best free class in the city." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn80S1.mp3"),
          options: [
            "Only through textbooks.",
            "By living in the UK.",
            "By listening to real, everyday English.",
            "Through private lessons.",
          ],
          correctAnswer: "By listening to real, everyday English.",
          hint: "Real people, not just textbooks.",
          explanation: "Isso! **Ouvindo inglês real do dia a dia**.",
          correction: "A resposta é **By listening to real, everyday English.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's been quite the journey.",
          transcript: "It's been quite the **journey**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn80S2.mp3"),
          options: ["jury", "journey", "journal"],
          correctAnswer: "journey",
          hint: "Jornada.",
          explanation: "**Quite the journey** = e que jornada.",
          correction: "You heard: “It's been quite the **journey**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Interviewer",
          say: "What advice would you give a beginner?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn80S3.mp3"),
          options: [
            "Beginners begin.",
            "Advice is free.",
            "Listen every day, and don't be afraid to sound silly.",
            "None.",
          ],
          correctAnswer: "Listen every day, and don't be afraid to sound silly.",
          hint: "Ele pede um conselho.",
          explanation: "Um conselho prático e encorajador fecha bem.",
          correction: "The best reply is **“Listen every day, and don't be afraid to sound silly.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm not going to stop learning.",
          real: "I'm not gonna stop learnin'.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn80S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn80S4R.mp3"),
          options: [
            "I'm not going to start learning.",
            "I'm not going to stop learning.",
            "I won't stop learning.",
            "I'm not going to stop teaching.",
          ],
          correctAnswer: "I'm not going to stop learning.",
          reductions: [["going to", "gonna"], ["learning", "learnin'"]],
          hint: "Gonna learnin'.",
          explanation: "Parabéns! Você terminou o C1-C2.",
          correction: "You heard: **“I'm not going to stop learning.”**",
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
          say: "You've come a long way.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn80S5.mp3"),
          options: [
            "You've come a long way.",
            "You've come a long day.",
            "You've gone a long way.",
            "You came a long way.",
          ],
          correctAnswer: "You've come a long way.",
          hint: "Come a long way = evoluir muito.",
          explanation: "**Come a long way** = evoluir muito.",
          correction: "You heard: **“You've come a long way.”**",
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
            { who: "Teacher", speaker: 0, text: "Congratulations. You've completed the C2 level." },
            { who: "Student", speaker: 1, text: "I can't believe it." },
            { who: "Teacher", speaker: 0, text: "Believe it. You understood native speakers at full speed today." },
            { who: "Student", speaker: 1, text: "Thank you for everything." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn80S6.mp3"),
          options: [
            "A student failed the exam.",
            "A new course is starting.",
            "A job interview.",
            "A student finished the C2 level.",
          ],
          correctAnswer: "A student finished the C2 level.",
          hint: "Completed the C2 level.",
          explanation: "Isso! **Terminou o C2**. E você também!",
          correction: "A resposta é **A student finished the C2 level.**",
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

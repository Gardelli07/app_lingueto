import createLessonScreen from "../../LessonScreen";

// Job interview (B1-B2), aula 3 (Confident vs nervous candidate). Set 1 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o candidato soa?",
          lines: [
            { who: "Interviewer", speaker: 0, text: "Tell me about yourself." },
            { who: "Rob", speaker: 1, text: "Um, well, I... I studied, uh, economics and, um..." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn03S1.mp3"),
          options: ["Nervous.", "Confident.", "Bored."],
          correctAnswer: "Nervous.",
          hint: "Ouça as hesitações: um, uh.",
          explanation: "Isso! As hesitações mostram que ele está **nervoso**.",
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
          question: "Como a candidata soa?",
          lines: [
            { who: "Interviewer", speaker: 0, text: "Why should we hire you?" },
            { who: "Diana", speaker: 1, text: "Because I've increased sales by thirty percent in every job I've had." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn03S2.mp3"),
          options: ["Nervous.", "Sarcastic.", "Confident."],
          correctAnswer: "Confident.",
          hint: "Ela responde direto, com números.",
          explanation: "Isso! Ela soa **confiante**.",
          correction: "A resposta é **Confident.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o entrevistador realmente acha?",
          lines: [
            { who: "Rob", speaker: 0, text: "I'm sorry I'm forty minutes late." },
            { who: "Interviewer", speaker: 1, text: "No problem. We had nothing else to do." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn03S3.mp3"),
          options: [
            "He doesn't mind at all.",
            "He's annoyed about the delay.",
            "He had a free afternoon.",
          ],
          correctAnswer: "He's annoyed about the delay.",
          hint: "Nothing else to do com ironia.",
          explanation: "Isso! Ele está **incomodado** com o atraso.",
          correction: "A resposta é **He's annoyed about the delay.**",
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
          say: "Take your time. There's no rush.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn03S4.mp3"),
          options: [
            "Thank you. I'm just a little nervous.",
            "I'm in a rush, sorry.",
            "Time is money.",
          ],
          correctAnswer: "Thank you. I'm just a little nervous.",
          hint: "Ele tenta acalmar o candidato.",
          explanation: "Agradecer e admitir o nervosismo é honesto e simpático.",
          correction: "The best reply is **“Thank you. I'm just a little nervous.”**",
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
          say: "That's a really interesting project.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn03S5.mp3"),
          options: [
            "Yes, it's not interesting.",
            "Sorry about that.",
            "Thanks! I'm very proud of it.",
          ],
          correctAnswer: "Thanks! I'm very proud of it.",
          hint: "Ele elogiou seu projeto.",
          explanation: "Aceitar o elogio com **I'm proud of it** é natural.",
          correction: "The best reply is **“Thanks! I'm very proud of it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm a fast learner.",
          transcript: "I'm a fast **learner**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn03S6.mp3"),
          options: ["leaner", "learner", "leader"],
          correctAnswer: "learner",
          hint: "É quem aprende.",
          explanation: "**Fast learner** = aprende rápido.",
          correction: "You heard: “I'm a fast **learner**.”",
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

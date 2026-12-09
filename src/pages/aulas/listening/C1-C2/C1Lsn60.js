import createLessonScreen from "../../LessonScreen";

// Customer escalations (C1-C2), aula 5 (Review of the set). Set 12 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a supervisora promete?",
          lines: [
            { who: "Supervisor", speaker: 0, text: "I'll call you back by five today with an update." },
            { who: "Customer", speaker: 1, text: "And if I don't hear from you?" },
            { who: "Supervisor", speaker: 0, text: "Here's my direct line." },
            { who: "Customer", speaker: 1, text: "OK, thank you." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn60S1.mp3"),
          options: [
            "A refund now.",
            "A visit tomorrow.",
            "Nothing.",
            "A call back by five with her direct line.",
          ],
          correctAnswer: "A call back by five with her direct line.",
          hint: "By five e direct line.",
          explanation: "Isso! **Retorno até as cinco** e linha direta.",
          correction: "A resposta é **A call back by five with her direct line.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Here's my direct line.",
          transcript: "Here's my **direct** line.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn60S2.mp3"),
          options: ["detect", "correct", "direct"],
          correctAnswer: "direct",
          hint: "Direct line = telefone direto.",
          explanation: "**Direct line** = número direto.",
          correction: "You heard: “Here's my **direct** line.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Customer",
          say: "Why should I trust you this time?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn60S3.mp3"),
          options: [
            "Trust is time.",
            "Because.",
            "Fair question. I'll put it in writing right now.",
            "You shouldn't.",
          ],
          correctAnswer: "Fair question. I'll put it in writing right now.",
          hint: "O cliente desconfia.",
          explanation: "Reconhecer e agir é a resposta.",
          correction: "The best reply is **“Fair question. I'll put it in writing right now.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm not going to let this happen again.",
          real: "I'm not gonna let this happen again.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn60S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn60S4R.mp3"),
          options: [
            "I'm not going to let this happen to you.",
            "I'm not going to let this happen again.",
            "I won't let this happen again.",
            "I'm going to let this happen again.",
          ],
          correctAnswer: "I'm not going to let this happen again.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm not going to let this happen again.”**",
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
          say: "We dropped the ball on this one.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn60S5.mp3"),
          options: [
            "We dropped the ball on this one.",
            "We dropped the bowl on this one.",
            "We dropped the ball on that one.",
            "We drop the ball on this one.",
          ],
          correctAnswer: "We dropped the ball on this one.",
          hint: "Drop the ball = falhar.",
          explanation: "**Dropped the ball** = pisamos na bola.",
          correction: "You heard: **“We dropped the ball on this one.”**",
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
            { who: "Customer", speaker: 0, text: "I just wanted to say thanks. Your team turned it around." },
            { who: "Supervisor", speaker: 1, text: "That means a lot. Thank you for giving us another chance." },
            { who: "Customer", speaker: 0, text: "I'll update my review." },
            { who: "Supervisor", speaker: 1, text: "Much appreciated." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn60S6.mp3"),
          options: [
            "A customer is complaining again.",
            "The supervisor is quitting.",
            "They're arguing.",
            "A customer is thanking the company.",
          ],
          correctAnswer: "A customer is thanking the company.",
          hint: "Thanks e update my review.",
          explanation: "Isso! O cliente **agradece**.",
          correction: "A resposta é **A customer is thanking the company.**",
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

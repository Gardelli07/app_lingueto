import createLessonScreen from "../../LessonScreen";

// Shopping (A0-A1), aula 3 (Can I try…? / I can't…). Set 3 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Can/can't: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can I try this on?",
          transcript: "Can I **try** this on?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn14S1.mp3"),
          options: ["tray", "buy", "try"],
          correctAnswer: "try",
          hint: "É o verbo de experimentar.",
          explanation: "**Try on** = experimentar roupa.",
          correction: "You heard: “Can I **try** this on?”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can't find my size.",
          transcript: "I **can't** find my size.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn14S2.mp3"),
          options: ["can", "can't", "cat"],
          correctAnswer: "can't",
          hint: "Ela não está achando.",
          explanation: "**I can't find** = Não consigo achar.",
          correction: "You heard: “I **can't** find my size.”",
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
          say: "You can pay at the front.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn14S3.mp3"),
          options: [
            "You can pay at the front.",
            "You can't pay at the front.",
            "You can play at the front.",
          ],
          correctAnswer: "You can pay at the front.",
          hint: "O can é fraco; o can't é mais forte.",
          explanation: "**You can pay** = Você pode pagar.",
          correction: "You heard: **“You can pay at the front.”**",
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
          say: "I can't buy it today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn14S4.mp3"),
          options: ["I can buy it today.", "I can't bring it today.", "I can't buy it today."],
          correctAnswer: "I can't buy it today.",
          hint: "Ouça o can't com o som mais forte.",
          explanation: "**I can't buy it** = Não posso comprar.",
          correction: "You heard: **“I can't buy it today.”**",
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
          say: "Can you wrap it, please?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn14S5.mp3"),
          options: [
            "Can you rap it, please?",
            "Can you wrap it, please?",
            "Can you wash it, please?",
          ],
          correctAnswer: "Can you wrap it, please?",
          hint: "É um pedido para embrulhar.",
          explanation: "**Wrap** = embrulhar.",
          correction: "You heard: **“Can you wrap it, please?”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A Emma pode trocar a blusa?",
          lines: [
            { who: "Emma", speaker: 0, text: "Can I return this shirt?" },
            { who: "Clerk", speaker: 1, text: "You can't return it, but you can exchange it." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn14S6.mp3"),
          options: [
            "She can exchange it, but not return it.",
            "She can return it.",
            "She can't do anything.",
          ],
          correctAnswer: "She can exchange it, but not return it.",
          hint: "Ouça can't e can na resposta.",
          explanation: "Isso! Ela **can't** devolver, mas **can** trocar.",
          correction: "A resposta é **She can exchange it, but not return it.**",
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

import createLessonScreen from "../../LessonScreen";

// Problems & complaints (A0-A1), aula 4 (I can / can't find it). Set 15 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Can/can't: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "I can't find my keys.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn75S1.mp3"),
          options: ["I can find my keys.", "I can't find my keys.", "I can't find my kids."],
          correctAnswer: "I can't find my keys.",
          hint: "Ouça can't e a última palavra.",
          explanation: "**Can't find** = não consigo achar.",
          correction: "You heard: **“I can't find my keys.”**",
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
          say: "You can get a refund.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn75S2.mp3"),
          options: ["You can get a refund.", "You can't get a refund.", "You can get a refill."],
          correctAnswer: "You can get a refund.",
          hint: "O can fraco é possibilidade.",
          explanation: "**Refund** = reembolso.",
          correction: "You heard: **“You can get a refund.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can't log in to my account.",
          transcript: "I **can't** log in to my account.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn75S3.mp3"),
          options: ["can", "cat", "can't"],
          correctAnswer: "can't",
          hint: "Ela não consegue entrar.",
          explanation: "**Can't log in** = não consigo entrar.",
          correction: "You heard: “I **can't** log in to my account.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We can fix it today.",
          transcript: "We can **fix** it today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn75S4.mp3"),
          options: ["six", "fix", "fit"],
          correctAnswer: "fix",
          hint: "Quer dizer consertar.",
          explanation: "**Fix** = consertar.",
          correction: "You heard: “We can **fix** it today.”",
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
          say: "He can't open the box.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn75S5.mp3"),
          options: [
            "He can't open the box.",
            "He can open the box.",
            "He can't open the books.",
          ],
          correctAnswer: "He can't open the box.",
          hint: "Ouça can't.",
          explanation: "**Can't open** = não consegue abrir.",
          correction: "You heard: **“He can't open the box.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A Grace consegue um reembolso?",
          lines: [
            { who: "Grace", speaker: 0, text: "Can I get my money back?" },
            { who: "Agent", speaker: 1, text: "You can't get a refund, but you can get store credit." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn75S6.mp3"),
          options: ["Yes, a full refund.", "No, nothing.", "No, but she can get store credit."],
          correctAnswer: "No, but she can get store credit.",
          hint: "Ouça can't e depois can.",
          explanation: "Isso! Reembolso **não**, mas **crédito na loja** sim.",
          correction: "A resposta é **No, but she can get store credit.**",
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

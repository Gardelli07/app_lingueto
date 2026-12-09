import createLessonScreen from "../../LessonScreen";

// Supermarket & money (A0-A1), aula 5 (Review of the set). Set 13 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Rosa esqueceu?",
          lines: [
            { who: "Rosa", speaker: 0, text: "Oh no, I forgot my wallet!" },
            { who: "Cashier", speaker: 1, text: "No problem. You can pay with your phone." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn66S1.mp3"),
          options: ["Her phone.", "Her wallet.", "Her bag."],
          correctAnswer: "Her wallet.",
          hint: "Ouça a palavra depois de forgot my.",
          explanation: "Isso! **Wallet** = carteira.",
          correction: "A resposta é **Her wallet.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Bananas are on sale.",
          transcript: "Bananas are on **sale**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn66S2.mp3"),
          options: ["sale", "sail", "salad"],
          correctAnswer: "sale",
          hint: "On sale = em promoção.",
          explanation: "**On sale** = em promoção.",
          correction: "You heard: “Bananas are on **sale**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Cashier",
          say: "Would you like cash back?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn66S3.mp3"),
          options: ["Yes, it's back.", "I'm back.", "No, thanks."],
          correctAnswer: "No, thanks.",
          hint: "Ele oferece dinheiro em espécie no caixa.",
          explanation: "**No, thanks** recusa.",
          correction: "The best reply is **“No, thanks.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What do you need?",
          real: "Whaddaya need?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn66S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn66S4R.mp3"),
          options: ["What did you need?", "What do you need?", "Why do you need it?"],
          correctAnswer: "What do you need?",
          reductions: [["what do you", "whaddaya"]],
          hint: "What do you vira whaddaya.",
          explanation: "Muito bem!",
          correction: "You heard: **“What do you need?”**",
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
          say: "Where can I find rice?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn66S5.mp3"),
          options: ["Where can I find rice?", "Where can I find ice?", "Where can I buy rice?"],
          correctAnswer: "Where can I find rice?",
          hint: "Ouça o verbo e a comida.",
          explanation: "**Rice** = arroz.",
          correction: "You heard: **“Where can I find rice?”**",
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
            { who: "Rosa", speaker: 0, text: "Excuse me, the price is wrong. The sign says two dollars." },
            { who: "Cashier", speaker: 1, text: "Oh, sorry. Let me fix it." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn66S6.mp3"),
          options: ["Rosa wants a bag.", "The store is closed.", "The price is wrong."],
          correctAnswer: "The price is wrong.",
          hint: "Ela fala do preço e da placa.",
          explanation: "Isso! O **preço está errado**.",
          correction: "A resposta é **The price is wrong.**",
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

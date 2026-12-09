import createLessonScreen from "../../LessonScreen";

// Bank & bills (B1-B2), aula 1 (Opening an account). Set 4 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que documentos a Sofia precisa?",
          lines: [
            { who: "Banker", speaker: 0, text: "To open an account, I'll need a photo ID and proof of address." },
            { who: "Sofia", speaker: 1, text: "Would a utility bill work as proof of address?" },
            { who: "Banker", speaker: 0, text: "Yes, as long as it's from the last three months." },
            { who: "Sofia", speaker: 1, text: "Perfect, I have one here." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn16S1.mp3"),
          options: [
            "Only a photo ID.",
            "A passport and a reference letter.",
            "A photo ID and proof of address.",
          ],
          correctAnswer: "A photo ID and proof of address.",
          hint: "Ouça depois de I'll need.",
          explanation: "Isso! **Photo ID and proof of address**.",
          correction: "A resposta é **A photo ID and proof of address.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "There's no monthly fee for students.",
          transcript: "There's no monthly **fee** for students.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn16S2.mp3"),
          options: ["free", "fee", "feet"],
          correctAnswer: "fee",
          hint: "É uma taxa.",
          explanation: "**Monthly fee** = taxa mensal.",
          correction: "You heard: “There's no monthly **fee** for students.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Banker",
          say: "Would you like a debit card or a credit card?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn16S3.mp3"),
          options: ["A debit card for now, please.", "Yes, a card.", "I'd like a credit."],
          correctAnswer: "A debit card for now, please.",
          hint: "Ele oferece dois tipos de cartão.",
          explanation: "Escolher uma das opções é a resposta clara.",
          correction: "The best reply is **“A debit card for now, please.”**",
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
            { who: "Banker", speaker: 0, text: "Just sign here and here." },
            { who: "Sofia", speaker: 1, text: "Done. When will I get my card?" },
            { who: "Banker", speaker: 0, text: "It'll arrive by mail in five to seven days." },
            { who: "Sofia", speaker: 1, text: "Great, thank you." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn16S4.mp3"),
          options: [
            "Sofia is paying a bill.",
            "Sofia is closing her account.",
            "Sofia is opening a bank account.",
          ],
          correctAnswer: "Sofia is opening a bank account.",
          hint: "Assinar e esperar o cartão chegar.",
          explanation: "Isso! Ela está **abrindo uma conta**.",
          correction: "A resposta é **Sofia is opening a bank account.**",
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
          say: "You can manage everything on the app.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn16S5.mp3"),
          options: [
            "You can manage everything on the map.",
            "You can manage everything on the app.",
            "You can't manage everything on the app.",
          ],
          correctAnswer: "You can manage everything on the app.",
          hint: "Ouça a última palavra.",
          explanation: "**Manage everything on the app** = gerenciar tudo pelo aplicativo.",
          correction: "You heard: **“You can manage everything on the app.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to need to activate it.",
          real: "You're gonna needa activate it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn16S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn16S6R.mp3"),
          options: [
            "You're going to need to activate it.",
            "You're going to need a new one.",
            "You need to activate it now.",
          ],
          correctAnswer: "You're going to need to activate it.",
          reductions: [["going to", "gonna"], ["need to", "needa"]],
          hint: "Need to vira needa.",
          explanation: "**Needa** = need to.",
          correction: "You heard: **“You're going to need to activate it.”**",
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

import createLessonScreen from "../../LessonScreen";

// Bank & bills (B1-B2), aula 5 (Review of the set). Set 4 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Sofia quer fazer?",
          lines: [
            { who: "Sofia", speaker: 0, text: "I'd like to transfer five hundred to my savings." },
            { who: "Banker", speaker: 1, text: "From your checking account?" },
            { who: "Sofia", speaker: 0, text: "Yes, please." },
            { who: "Banker", speaker: 1, text: "Done. Anything else?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn20S1.mp3"),
          options: ["Withdraw cash.", "Transfer money to her savings.", "Open a new account."],
          correctAnswer: "Transfer money to her savings.",
          hint: "Ouça o verbo transfer.",
          explanation: "Isso! **Transfer to savings** = transferir para a poupança.",
          correction: "A resposta é **Transfer money to her savings.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I need to withdraw some cash.",
          transcript: "I need to **withdraw** some cash.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn20S2.mp3"),
          options: ["withdraw", "withdrew", "window"],
          correctAnswer: "withdraw",
          hint: "Quer dizer sacar.",
          explanation: "**Withdraw cash** = sacar dinheiro.",
          correction: "You heard: “I need to **withdraw** some cash.”",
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
          say: "Would you like to set up automatic payments?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn20S3.mp3"),
          options: [
            "Yes, I paid automatically.",
            "Payments are set.",
            "Yes, that would make my life easier.",
          ],
          correctAnswer: "Yes, that would make my life easier.",
          hint: "Ele oferece débito automático.",
          explanation: "Aceitar e explicar o motivo é natural.",
          correction: "The best reply is **“Yes, that would make my life easier.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to pay the rent tomorrow.",
          real: "I gotta pay the rent tomorrow.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn20S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn20S4R.mp3"),
          options: [
            "I've got to pay the rest tomorrow.",
            "I've got to pay the rent tomorrow.",
            "I want to pay the rent tomorrow.",
          ],
          correctAnswer: "I've got to pay the rent tomorrow.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "Muito bem!",
          correction: "You heard: **“I've got to pay the rent tomorrow.”**",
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
          say: "My bill went up again.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn20S5.mp3"),
          options: [
            "My bill went up again.",
            "My bill went out again.",
            "My bill went up a gain.",
          ],
          correctAnswer: "My bill went up again.",
          hint: "Ouça a preposição.",
          explanation: "**Went up** = subiu.",
          correction: "You heard: **“My bill went up again.”**",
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
            { who: "Tom", speaker: 0, text: "The machine took my card!" },
            { who: "Sofia", speaker: 1, text: "Seriously? Call the bank right now." },
            { who: "Tom", speaker: 0, text: "It's Sunday. They're closed." },
            { who: "Sofia", speaker: 1, text: "There's a 24-hour number on the back of... oh, wait." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn20S6.mp3"),
          options: ["Tom lost his wallet.", "The bank is open.", "An ATM kept Tom's card."],
          correctAnswer: "An ATM kept Tom's card.",
          hint: "The machine took my card.",
          explanation: "Isso! O **caixa eletrônico engoliu o cartão**.",
          correction: "A resposta é **An ATM kept Tom's card.**",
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

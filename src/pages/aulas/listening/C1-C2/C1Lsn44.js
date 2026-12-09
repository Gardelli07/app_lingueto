import createLessonScreen from "../../LessonScreen";

// Legal & contracts (C1-C2), aula 4 (Can terminate / can't terminate). Set 9 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Can/can't: 6 slides,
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
          say: "Either party can terminate with thirty days' notice.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn44S1.mp3"),
          options: [
            "Either party can terminate with thirty days' notice.",
            "Neither party can terminate with thirty days' notice.",
            "Either party can't terminate with thirty days' notice.",
            "Either party can terminate with thirteen days' notice.",
          ],
          correctAnswer: "Either party can terminate with thirty days' notice.",
          hint: "Either/neither e can/can't.",
          explanation: "**Either party can terminate** = qualquer parte pode rescindir.",
          correction: "You heard: **“Either party can terminate with thirty days' notice.”**",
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
          say: "The landlord can't enter without permission.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn44S2.mp3"),
          options: [
            "The landlord can enter without permission.",
            "The landlord can't enter with permission.",
            "The landlord can't enter without permits.",
            "The landlord can't enter without permission.",
          ],
          correctAnswer: "The landlord can't enter without permission.",
          hint: "Ouça can't e without.",
          explanation: "**Can't enter without permission** = não pode entrar sem permissão.",
          correction: "You heard: **“The landlord can't enter without permission.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You can't sublet the apartment.",
          transcript: "You can't **sublet** the apartment.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn44S3.mp3"),
          options: ["subtle", "outlet", "sublet"],
          correctAnswer: "sublet",
          hint: "Sublet = sublocar.",
          explanation: "**Sublet** = sublocar.",
          correction: "You heard: “You can't **sublet** the apartment.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We can renew for another year.",
          transcript: "We can **renew** for another year.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn44S4.mp3"),
          options: ["review", "renew", "renewal"],
          correctAnswer: "renew",
          hint: "Renew = renovar.",
          explanation: "**Renew** = renovar.",
          correction: "You heard: “We can **renew** for another year.”",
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
          say: "They can't have read the contract properly.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn44S5.mp3"),
          options: [
            "They can have read the contract properly.",
            "They can't have read the contract properly.",
            "They can't have signed the contract properly.",
            "They couldn't read the contract properly.",
          ],
          correctAnswer: "They can't have read the contract properly.",
          hint: "Can't have = impossível que tenham.",
          explanation: "**Can't have read** = não podem ter lido direito.",
          correction: "You heard: **“They can't have read the contract properly.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Marcus pode fazer?",
          lines: [
            { who: "Marcus", speaker: 0, text: "Can I break the lease early?" },
            { who: "Lawyer", speaker: 1, text: "You can't simply walk away, but you can find a replacement tenant and leave with no penalty." },
            { who: "Marcus", speaker: 0, text: "That's doable." },
            { who: "Lawyer", speaker: 1, text: "It's your best option." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn44S6.mp3"),
          options: [
            "Leave anytime with no conditions.",
            "Never leave early.",
            "Leave if he finds a replacement tenant.",
            "Pay double rent.",
          ],
          correctAnswer: "Leave if he finds a replacement tenant.",
          hint: "Can't simply walk away, but you can...",
          explanation: "Isso! Pode sair **se encontrar outro inquilino**.",
          correction: "A resposta é **Leave if he finds a replacement tenant.**",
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

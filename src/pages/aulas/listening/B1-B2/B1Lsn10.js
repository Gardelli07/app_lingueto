import createLessonScreen from "../../LessonScreen";

// Renting an apartment (B1-B2), aula 5 (Review of the set). Set 2 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o apartamento é mais barato?",
          lines: [
            { who: "Carlos", speaker: 0, text: "Why is this one cheaper?" },
            { who: "Landlord", speaker: 1, text: "It's on the ground floor and faces the street." },
            { who: "Carlos", speaker: 0, text: "So it's noisy?" },
            { who: "Landlord", speaker: 1, text: "A little, during rush hour." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn10S1.mp3"),
          options: [
            "It's very small.",
            "It has no kitchen.",
            "It's on the ground floor facing the street.",
          ],
          correctAnswer: "It's on the ground floor facing the street.",
          hint: "Ouça a resposta do proprietário.",
          explanation: "Isso! **Ground floor** e de frente para a rua.",
          correction: "A resposta é **It's on the ground floor facing the street.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Utilities are not included.",
          transcript: "Utilities are **not** included.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn10S2.mp3"),
          options: ["now", "not", "note"],
          correctAnswer: "not",
          hint: "É a palavra que deixa a frase negativa.",
          explanation: "**Utilities** (água, luz e gás) **não** estão incluídas.",
          correction: "You heard: “Utilities are **not** included.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Landlord",
          say: "Do you have any references?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn10S3.mp3"),
          options: [
            "Yes, my previous landlord can vouch for me.",
            "Yes, I referenced a book.",
            "No, I'm not a reference.",
          ],
          correctAnswer: "Yes, my previous landlord can vouch for me.",
          hint: "Ele pede referências.",
          explanation: "**Vouch for me** = dar referências sobre mim.",
          correction: "The best reply is **“Yes, my previous landlord can vouch for me.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I should have read the contract.",
          real: "I shoulda read the contract.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn10S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn10S4R.mp3"),
          options: [
            "I should read the contract.",
            "I could have read the contract.",
            "I should have read the contract.",
          ],
          correctAnswer: "I should have read the contract.",
          reductions: [["should have", "shoulda"]],
          hint: "Should have vira shoulda.",
          explanation: "**Shoulda** = should have.",
          correction: "You heard: **“I should have read the contract.”**",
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
          say: "The building has a gym and a laundry room.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn10S5.mp3"),
          options: [
            "The building has a gym and a living room.",
            "The building has a gym and a laundry room.",
            "The building had a gym and a laundry room.",
          ],
          correctAnswer: "The building has a gym and a laundry room.",
          hint: "Ouça o verbo e o último lugar.",
          explanation: "**Laundry room** = lavanderia.",
          correction: "You heard: **“The building has a gym and a laundry room.”**",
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
            { who: "Carlos", speaker: 0, text: "Here are the keys. Everything is clean." },
            { who: "Landlord", speaker: 1, text: "Thanks. I'll check the apartment and send back your deposit." },
            { who: "Carlos", speaker: 0, text: "When will I get it?" },
            { who: "Landlord", speaker: 1, text: "Within two weeks." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn10S6.mp3"),
          options: [
            "Carlos is moving out.",
            "Carlos is moving in.",
            "Carlos is buying the apartment.",
          ],
          correctAnswer: "Carlos is moving out.",
          hint: "Ele devolve as chaves e espera o depósito.",
          explanation: "Isso! Ele está **se mudando para fora**.",
          correction: "A resposta é **Carlos is moving out.**",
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

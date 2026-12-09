import createLessonScreen from "../../LessonScreen";

// Supermarket & money (A0-A1), aula 3 (Didja find everything?). Set 13 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Did you find everything?",
          real: "Didja find everything?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn64S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn64S1R.mp3"),
          options: [
            "Did you find everything?",
            "Did you find anything?",
            "Do you find everything?",
          ],
          correctAnswer: "Did you find everything?",
          reductions: [["did you", "didja"]],
          hint: "Did you vira didja.",
          explanation: "**Didja** = did you.",
          correction: "You heard: **“Did you find everything?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you need a bag?",
          real: "D'ya need a bag?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn64S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn64S2R.mp3"),
          options: ["Do you need a bug?", "Did you need a bag?", "Do you need a bag?"],
          correctAnswer: "Do you need a bag?",
          reductions: [["do you", "d'ya"]],
          hint: "Do you vira d'ya.",
          explanation: "**D'ya need** = do you need.",
          correction: "You heard: **“Do you need a bag?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to pay with my phone.",
          real: "I'm gonna pay with my phone.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn64S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn64S3R.mp3"),
          options: [
            "I'm going to play with my phone.",
            "I'm going to pay with my phone.",
            "I pay with my phone.",
          ],
          correctAnswer: "I'm going to pay with my phone.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "**Pay with my phone** = pagar com o celular.",
          correction: "You heard: **“I'm going to pay with my phone.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Aisle five, next to the bread.",
          transcript: "Aisle five, next to the **bread**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn64S4.mp3"),
          options: ["bread", "bed", "breed"],
          correctAnswer: "bread",
          hint: "É um alimento de padaria.",
          explanation: "**Bread** = pão.",
          correction: "You heard: “Aisle five, next to the **bread**.”",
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
          say: "We're out of eggs.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn64S5.mp3"),
          options: ["We're out of legs.", "We're out of eggs today?", "We're out of eggs."],
          correctAnswer: "We're out of eggs.",
          hint: "Out of = acabou.",
          explanation: "**We're out of eggs** = Os ovos acabaram.",
          correction: "You heard: **“We're out of eggs.”**",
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
          say: "Wanna sign up for our card?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn64S6.mp3"),
          options: ["Yes, I'm signing.", "No, thanks. Not today.", "It's a card."],
          correctAnswer: "No, thanks. Not today.",
          hint: "Ele oferece o cartão da loja.",
          explanation: "**Not today** recusa com educação.",
          correction: "The best reply is **“No, thanks. Not today.”**",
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

import createLessonScreen from "../../LessonScreen";

// Café & restaurant (A0-A1), aula 3 (Whaddaya want? Lemme get…). Set 2 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Let me get a coffee, please.",
          real: "Lemme get a coffee, please.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn09S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn09S1R.mp3"),
          options: [
            "Let me make a coffee, please.",
            "Let me get a coffee, please.",
            "Let me get some coffee, please.",
          ],
          correctAnswer: "Let me get a coffee, please.",
          reductions: [["let me", "lemme"]],
          hint: "Let me vira uma palavra só.",
          explanation: "**Lemme** = let me. Muito comum em pedidos.",
          correction: "You heard: **“Let me get a coffee, please.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What do you want?",
          real: "Whaddaya want?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn09S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn09S2R.mp3"),
          options: ["What do you want?", "What did you want?", "Where do you want?"],
          correctAnswer: "What do you want?",
          reductions: [["what do you", "whaddaya"]],
          hint: "Três palavras viram uma só.",
          explanation: "**Whaddaya** = what do you.",
          correction: "You heard: **“What do you want?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to share a pizza?",
          real: "D'ya wanna share a pizza?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn09S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn09S3R.mp3"),
          options: [
            "Do you want a big pizza?",
            "Do you want to order a pizza?",
            "Do you want to share a pizza?",
          ],
          correctAnswer: "Do you want to share a pizza?",
          reductions: [["do you", "d'ya"], ["want to", "wanna"]],
          hint: "Ouça o verbo depois de wanna.",
          explanation: "**D'ya wanna** = do you want to.",
          correction: "You heard: **“Do you want to share a pizza?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm gonna have the pasta.",
          transcript: "I'm gonna have the **pasta**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn09S4.mp3"),
          options: ["pizza", "pasta", "past"],
          correctAnswer: "pasta",
          hint: "É uma comida italiana.",
          explanation: "**I'm gonna have** = Eu vou querer.",
          correction: "You heard: “I'm gonna have the **pasta**.”",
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
          say: "Can I get a refill?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn09S5.mp3"),
          options: ["Can I get a refill?", "Can I get a free one?", "Can I get the bill?"],
          correctAnswer: "Can I get a refill?",
          hint: "É um pedido para encher o copo de novo.",
          explanation: "**Refill** = encher de novo.",
          correction: "You heard: **“Can I get a refill?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waiter",
          say: "Anything else?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn09S6.mp3"),
          options: ["Yes, it's ten.", "I'm from here.", "No, that's all, thanks."],
          correctAnswer: "No, that's all, thanks.",
          hint: "Ele pergunta se você quer mais alguma coisa.",
          explanation: "**That's all** = É só isso.",
          correction: "The best reply is **“No, that's all, thanks.”**",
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

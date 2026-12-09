import createLessonScreen from "../../LessonScreen";

// Parties (A0-A1), aula 1 (Birthday party). Set 16 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantos anos o Tom faz?",
          lines: [
            { who: "Amy", speaker: 0, text: "Happy birthday, Tom! How old are you today?" },
            { who: "Tom", speaker: 1, text: "Thirty! I feel old." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn77S1.mp3"),
          options: ["Thirteen.", "Forty.", "Thirty."],
          correctAnswer: "Thirty.",
          hint: "Ele responde e diz que se sente velho.",
          explanation: "Isso! **Thirty** = trinta.",
          correction: "A resposta é **Thirty.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I got you a present.",
          transcript: "I got you a **present**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn77S2.mp3"),
          options: ["parent", "present", "pleasant"],
          correctAnswer: "present",
          hint: "É um presente.",
          explanation: "**Present** = presente.",
          correction: "You heard: “I got you a **present**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Amy",
          say: "Make a wish!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn77S3.mp3"),
          options: ["OK! Done!", "I'm thirty.", "Happy birthday!"],
          correctAnswer: "OK! Done!",
          hint: "É antes de soprar as velas.",
          explanation: "**Make a wish** = faça um pedido.",
          correction: "The best reply is **“OK! Done!”**",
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
            { who: "Everyone", speaker: 0, text: "Happy birthday to you!" },
            { who: "Tom", speaker: 1, text: "Thank you, everybody!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn77S4.mp3"),
          options: ["A wedding.", "A business meeting.", "A birthday party."],
          correctAnswer: "A birthday party.",
          hint: "Happy birthday to you.",
          explanation: "Exato! Uma **festa de aniversário**.",
          correction: "A resposta é **A birthday party.**",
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
          say: "The cake is chocolate.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn77S5.mp3"),
          options: [
            "The cake is chocolate chip.",
            "The cake is chocolate.",
            "The cat is chocolate.",
          ],
          correctAnswer: "The cake is chocolate.",
          hint: "Ouça a palavra cake.",
          explanation: "**Cake** = bolo.",
          correction: "You heard: **“The cake is chocolate.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Are you going to open your presents?",
          real: "Ya gonna open your presents?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn77S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn77S6R.mp3"),
          options: [
            "Are you going to open your presents?",
            "Are you going to open the presents?",
            "Did you open your presents?",
          ],
          correctAnswer: "Are you going to open your presents?",
          reductions: [["are you", "ya"], ["going to", "gonna"]],
          hint: "Are you some quase todo.",
          explanation: "Muito bem!",
          correction: "You heard: **“Are you going to open your presents?”**",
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

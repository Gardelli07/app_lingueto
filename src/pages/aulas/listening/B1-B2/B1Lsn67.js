import createLessonScreen from "../../LessonScreen";

// Health & gym (B1-B2), aula 2 (Reps and minutes). Set 14 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Do fifteen reps on each side.",
          transcript: "Do **fifteen** reps on each side.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn67S1.mp3"),
          options: ["fifty", "sixteen", "fifteen"],
          correctAnswer: "fifteen",
          hint: "Teen no final.",
          explanation: "**Fifteen reps** = 15 repetições.",
          correction: "You heard: “Do **fifteen** reps on each side.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Rest for ninety seconds.",
          transcript: "Rest for **ninety** seconds.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn67S2.mp3"),
          options: ["nineteen", "ninety", "nine"],
          correctAnswer: "ninety",
          hint: "Ty no final.",
          explanation: "**Ninety seconds** = 90 segundos.",
          correction: "You heard: “Rest for **ninety** seconds.”",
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
          say: "Hold it for thirty seconds.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn67S3.mp3"),
          options: [
            "Hold it for thirty seconds.",
            "Hold it for thirteen seconds.",
            "Hold it for thirty minutes.",
          ],
          correctAnswer: "Hold it for thirty seconds.",
          hint: "Ouça o número e a unidade.",
          explanation: "**Hold it** = segure.",
          correction: "You heard: **“Hold it for thirty seconds.”**",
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
          say: "We'll do four rounds of five exercises.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn67S4.mp3"),
          options: [
            "We'll do five rounds of four exercises.",
            "We'll do four rounds of nine exercises.",
            "We'll do four rounds of five exercises.",
          ],
          correctAnswer: "We'll do four rounds of five exercises.",
          hint: "Ouça os números na ordem.",
          explanation: "**Four rounds** = quatro rodadas.",
          correction: "You heard: **“We'll do four rounds of five exercises.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantas vezes por semana o Kevin vai treinar?",
          lines: [
            { who: "Trainer", speaker: 0, text: "How often can you train?" },
            { who: "Kevin", speaker: 1, text: "Three times a week, maybe four." },
            { who: "Trainer", speaker: 0, text: "Let's start with three." },
            { who: "Kevin", speaker: 1, text: "OK." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn67S5.mp3"),
          options: ["Four times a week.", "Three times a week.", "Every day."],
          correctAnswer: "Three times a week.",
          hint: "Ouça a decisão final do treinador.",
          explanation: "Isso! Começam com **three**.",
          correction: "A resposta é **Three times a week.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Trainer",
          say: "How many push-ups can you do?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn67S6.mp3"),
          options: ["About twenty, on a good day.", "Push-ups are hard.", "I do it."],
          correctAnswer: "About twenty, on a good day.",
          hint: "Ele quer um número.",
          explanation: "Dar um número aproximado é natural.",
          correction: "The best reply is **“About twenty, on a good day.”**",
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

import createLessonScreen from "../../LessonScreen";

// Pharmacy & doctor (B1-B2), aula 3 (The doctor's instructions). Set 5 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que a médica está falando?",
          lines: [
            { who: "Doctor", speaker: 0, text: "You need to rest for three days and avoid heavy lifting." },
            { who: "Ellen", speaker: 1, text: "Can I go to work?" },
            { who: "Doctor", speaker: 0, text: "You can work from home, but no gym this week." },
            { who: "Ellen", speaker: 1, text: "OK, I understand." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn23S1.mp3"),
          options: ["A new diet.", "Instructions for recovery.", "A surgery date."],
          correctAnswer: "Instructions for recovery.",
          hint: "Ela fala de descanso e de evitar esforço.",
          explanation: "Isso! **Instruções de recuperação**.",
          correction: "A resposta é **Instructions for recovery.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por quantos dias a Ellen deve descansar?",
          lines: [
            { who: "Doctor", speaker: 0, text: "You need to rest for three days and avoid heavy lifting." },
            { who: "Ellen", speaker: 1, text: "Can I go to work?" },
            { who: "Doctor", speaker: 0, text: "You can work from home, but no gym this week." },
            { who: "Ellen", speaker: 1, text: "OK, I understand." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn23S2.mp3"),
          options: ["Three days.", "A week.", "Two days."],
          correctAnswer: "Three days.",
          hint: "Ouça logo no início.",
          explanation: "Isso! **Three days**.",
          correction: "A resposta é **Three days.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Ellen não pode fazer?",
          lines: [
            { who: "Doctor", speaker: 0, text: "You need to rest for three days and avoid heavy lifting." },
            { who: "Ellen", speaker: 1, text: "Can I go to work?" },
            { who: "Doctor", speaker: 0, text: "You can work from home, but no gym this week." },
            { who: "Ellen", speaker: 1, text: "OK, I understand." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn23S3.mp3"),
          options: ["Work from home.", "Walk.", "Go to the gym."],
          correctAnswer: "Go to the gym.",
          hint: "Ouça no gym.",
          explanation: "Isso! **No gym this week**.",
          correction: "A resposta é **Go to the gym.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Doctor",
          say: "Call me if the pain gets worse.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn23S4.mp3"),
          options: ["The pain is a doctor.", "I will. Thank you, doctor.", "I'm calling now."],
          correctAnswer: "I will. Thank you, doctor.",
          hint: "Ela dá uma orientação final.",
          explanation: "**I will** confirma.",
          correction: "The best reply is **“I will. Thank you, doctor.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Avoid heavy lifting.",
          transcript: "Avoid **heavy** lifting.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn23S5.mp3"),
          options: ["heavy", "happy", "heady"],
          correctAnswer: "heavy",
          hint: "Quer dizer pesado.",
          explanation: "**Heavy lifting** = levantar peso.",
          correction: "You heard: “Avoid **heavy** lifting.”",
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
          say: "It's nothing serious.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn23S6.mp3"),
          options: ["It's nothing series.", "It's something serious.", "It's nothing serious."],
          correctAnswer: "It's nothing serious.",
          hint: "É uma notícia tranquilizadora.",
          explanation: "**Nothing serious** = nada grave.",
          correction: "You heard: **“It's nothing serious.”**",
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

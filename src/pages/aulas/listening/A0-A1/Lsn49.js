import createLessonScreen from "../../LessonScreen";

// Health (A0-A1), aula 3 (Days, times, how many times). Set 10 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Take one pill twice a day.",
          transcript: "Take one pill **twice** a day.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn49S1.mp3"),
          options: ["twice", "twelve", "nice"],
          correctAnswer: "twice",
          hint: "Quer dizer duas vezes.",
          explanation: "**Twice a day** = duas vezes por dia.",
          correction: "You heard: “Take one pill **twice** a day.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Come back in two weeks.",
          transcript: "Come back in two **weeks**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn49S2.mp3"),
          options: ["weak", "works", "weeks"],
          correctAnswer: "weeks",
          hint: "É uma unidade de tempo.",
          explanation: "**Two weeks** = duas semanas.",
          correction: "You heard: “Come back in two **weeks**.”",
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
          say: "Your appointment is at eleven fifteen.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn49S3.mp3"),
          options: [
            "Your appointment is at eleven fifty.",
            "Your appointment is at eleven fifteen.",
            "Your appointment is at seven fifteen.",
          ],
          correctAnswer: "Your appointment is at eleven fifteen.",
          hint: "Ouça o horário inteiro.",
          explanation: "**Eleven fifteen** = 11h15.",
          correction: "You heard: **“Your appointment is at eleven fifteen.”**",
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
          say: "Three times a day, after meals.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn49S4.mp3"),
          options: [
            "Three times a day, after meals.",
            "Three times a day, before meals.",
            "Two times a day, after meals.",
          ],
          correctAnswer: "Three times a day, after meals.",
          hint: "Ouça o número e after ou before.",
          explanation: "**After meals** = depois das refeições.",
          correction: "You heard: **“Three times a day, after meals.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantos dias o Sam deve descansar?",
          lines: [
            { who: "Doctor", speaker: 0, text: "Stay home and rest for five days." },
            { who: "Sam", speaker: 1, text: "Five days? OK." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn49S5.mp3"),
          options: ["Four days.", "Five weeks.", "Five days."],
          correctAnswer: "Five days.",
          hint: "Ele repete o número.",
          explanation: "Isso! **Five days** = cinco dias.",
          correction: "A resposta é **Five days.**",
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
          say: "How many hours do you sleep?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn49S6.mp3"),
          options: ["At night.", "About six hours.", "In my bed."],
          correctAnswer: "About six hours.",
          hint: "Ele quer um número.",
          explanation: "**About six hours** = umas seis horas.",
          correction: "The best reply is **“About six hours.”**",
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

import createLessonScreen from "../../LessonScreen";

// At work (A0-A1), aula 3 (I gotta finish this). Set 8 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to finish this report.",
          real: "I gotta finish this report.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn39S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn39S1R.mp3"),
          options: [
            "I've got this report.",
            "I've got to finish this report.",
            "I want to finish this report.",
          ],
          correctAnswer: "I've got to finish this report.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "**Gotta** = got to (preciso).",
          correction: "You heard: **“I've got to finish this report.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to get lunch?",
          real: "D'ya wanna get lunch?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn39S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn39S2R.mp3"),
          options: [
            "Do you want to get lunch?",
            "Do you want to eat lunch?",
            "Did you get lunch?",
          ],
          correctAnswer: "Do you want to get lunch?",
          reductions: [["do you", "d'ya"], ["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "**Wanna get lunch?** = Quer almoçar?",
          correction: "You heard: **“Do you want to get lunch?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Let me see.",
          real: "Lemme see.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn39S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn39S3R.mp3"),
          options: ["Let me say.", "Let's see.", "Let me see."],
          correctAnswer: "Let me see.",
          reductions: [["let me", "lemme"]],
          hint: "Let me vira lemme.",
          explanation: "**Lemme see** = deixa eu ver.",
          correction: "You heard: **“Let me see.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The meeting got moved to Friday.",
          transcript: "The meeting got moved to **Friday**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn39S4.mp3"),
          options: ["Monday", "Friday", "fried"],
          correctAnswer: "Friday",
          hint: "É um dia da semana.",
          explanation: "**Moved to Friday** = mudou para sexta.",
          correction: "You heard: “The meeting got moved to **Friday**.”",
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
          say: "I'm kind of busy right now.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn39S5.mp3"),
          options: [
            "I'm kind of busy right now.",
            "I'm kind and busy right now.",
            "I'm kind of dizzy right now.",
          ],
          correctAnswer: "I'm kind of busy right now.",
          hint: "Kind of = meio, um pouco.",
          explanation: "**Kind of busy** = meio ocupado.",
          correction: "You heard: **“I'm kind of busy right now.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Dan",
          say: "Gonna grab a coffee. Want one?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn39S6.mp3"),
          options: ["I'm going to work.", "It's on my desk.", "Yes, please! Thanks."],
          correctAnswer: "Yes, please! Thanks.",
          hint: "Ele oferece um café.",
          explanation: "**Yes, please** aceita a oferta.",
          correction: "The best reply is **“Yes, please! Thanks.”**",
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

import createLessonScreen from "../../LessonScreen";

// Review (B1-B2), aula 4 (The real-speed challenge). Set 16 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you going to do about it?",
          real: "Whatcha gonna do about it?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn79S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn79S1R.mp3"),
          options: [
            "What are you doing about it?",
            "What did you do about it?",
            "What are you going to do about it?",
          ],
          correctAnswer: "What are you going to do about it?",
          reductions: [["what are you", "whatcha"], ["going to", "gonna"]],
          hint: "Whatcha gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“What are you going to do about it?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I would have called if I'd known.",
          real: "I woulda called if I'd known.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn79S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn79S2R.mp3"),
          options: [
            "I would call if I knew.",
            "I would have called if I'd known.",
            "I could have called if I'd known.",
          ],
          correctAnswer: "I would have called if I'd known.",
          reductions: [["would have", "woulda"]],
          hint: "Woulda = would have.",
          explanation: "Ótimo!",
          correction: "You heard: **“I would have called if I'd known.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Did you want to come with us?",
          real: "Didja wanna come with us?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn79S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn79S3R.mp3"),
          options: [
            "Did you want to come with us?",
            "Do you want to come with us?",
            "Did you want to come with them?",
          ],
          correctAnswer: "Did you want to come with us?",
          reductions: [["did you", "didja"], ["want to", "wanna"]],
          hint: "Didja wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“Did you want to come with us?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I dunno, maybe later.",
          transcript: "I dunno, maybe **later**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn79S4.mp3"),
          options: ["letter", "ladder", "later"],
          correctAnswer: "later",
          hint: "É mais tarde.",
          explanation: "**Maybe later** = talvez depois.",
          correction: "You heard: “I dunno, maybe **later**.”",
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
          say: "Lemme think about it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn79S5.mp3"),
          options: [
            "Let me think about it now.",
            "Lemme think about it.",
            "Lemme drink about it.",
          ],
          correctAnswer: "Lemme think about it.",
          hint: "Ouça o verbo.",
          explanation: "**Lemme think** = deixa eu pensar.",
          correction: "You heard: **“Lemme think about it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Leo",
          say: "Ya wanna grab lunch or whatever?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn79S6.mp3"),
          options: ["Sure, I'm starving.", "Whatever is lunch.", "I grabbed it."],
          correctAnswer: "Sure, I'm starving.",
          hint: "Ya wanna = do you want to.",
          explanation: "**I'm starving** = estou morrendo de fome.",
          correction: "The best reply is **“Sure, I'm starving.”**",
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

import createLessonScreen from "../../LessonScreen";

// Courses & school (B1-B2), aula 4 (Didja do the homework?). Set 11 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Did you do the homework?",
          real: "Didja do the homework?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn54S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn54S1R.mp3"),
          options: [
            "Did you do the homework?",
            "Did you do the housework?",
            "Do you do the homework?",
          ],
          correctAnswer: "Did you do the homework?",
          reductions: [["did you", "didja"]],
          hint: "Did you vira didja.",
          explanation: "**Didja** = did you.",
          correction: "You heard: **“Did you do the homework?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to fail this test.",
          real: "I'm gonna fail this test.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn54S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn54S2R.mp3"),
          options: [
            "I'm going to pass this test.",
            "I failed this test.",
            "I'm going to fail this test.",
          ],
          correctAnswer: "I'm going to fail this test.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm going to fail this test.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What did you get on the exam?",
          real: "Whadja get on the exam?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn54S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn54S3R.mp3"),
          options: [
            "What do you get on the exam?",
            "What did you get on the exam?",
            "What did you bet on the exam?",
          ],
          correctAnswer: "What did you get on the exam?",
          reductions: [["what did you", "whadja"]],
          hint: "What did you vira whadja.",
          explanation: "**Whadja** = what did you.",
          correction: "You heard: **“What did you get on the exam?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I kinda forgot about it.",
          transcript: "I kinda **forgot** about it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn54S4.mp3"),
          options: ["forgot", "forget", "fought"],
          correctAnswer: "forgot",
          hint: "É o passado de forget.",
          explanation: "**Forgot** = esqueci.",
          correction: "You heard: “I kinda **forgot** about it.”",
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
          say: "Wanna study together?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn54S5.mp3"),
          options: ["Wanna study tonight?", "Want to study together?", "Wanna study together?"],
          correctAnswer: "Wanna study together?",
          hint: "Ouça a redução e a última palavra.",
          explanation: "**Study together** = estudar juntos.",
          correction: "You heard: **“Wanna study together?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Classmate",
          say: "Gotta pen I can borrow?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn54S6.mp3"),
          options: ["I gotta go.", "Sure, here you go.", "A pen is borrowed."],
          correctAnswer: "Sure, here you go.",
          hint: "Gotta = got a.",
          explanation: "**Here you go** entrega a caneta.",
          correction: "The best reply is **“Sure, here you go.”**",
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

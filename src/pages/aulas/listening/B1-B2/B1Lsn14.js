import createLessonScreen from "../../LessonScreen";

// Travel problems (B1-B2), aula 4 (We shoulda left earlier). Set 3 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We should have left earlier.",
          real: "We shoulda left earlier.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn14S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn14S1R.mp3"),
          options: [
            "We should leave earlier.",
            "We should have left earlier.",
            "We could have left earlier.",
          ],
          correctAnswer: "We should have left earlier.",
          reductions: [["should have", "shoulda"]],
          hint: "Should have vira shoulda.",
          explanation: "**Shoulda left earlier** = deveríamos ter saído mais cedo.",
          correction: "You heard: **“We should have left earlier.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I could have told you that.",
          real: "I coulda told ya that.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn14S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn14S2R.mp3"),
          options: [
            "I could have told you that.",
            "I could tell you that.",
            "I would have told you that.",
          ],
          correctAnswer: "I could have told you that.",
          reductions: [["could have", "coulda"], ["you", "ya"]],
          hint: "Could have vira coulda.",
          explanation: "**Coulda** = could have.",
          correction: "You heard: **“I could have told you that.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you going to do now?",
          real: "Whatcha gonna do now?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn14S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn14S3R.mp3"),
          options: [
            "What are you doing now?",
            "What did you do now?",
            "What are you going to do now?",
          ],
          correctAnswer: "What are you going to do now?",
          reductions: [["what are you", "whatcha"], ["going to", "gonna"]],
          hint: "Whatcha gonna = what are you going to.",
          explanation: "Muito bem!",
          correction: "You heard: **“What are you going to do now?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I kinda like airports, actually.",
          transcript: "I **kinda** like airports, actually.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn14S4.mp3"),
          options: ["kind", "kinda", "candy"],
          correctAnswer: "kinda",
          hint: "É a forma reduzida de kind of.",
          explanation: "**Kinda** = kind of (meio que).",
          correction: "You heard: “I **kinda** like airports, actually.”",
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
          say: "Lemme check the app.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn14S5.mp3"),
          options: ["Lemme check the app.", "Let me check the map.", "Lemme check the cap."],
          correctAnswer: "Lemme check the app.",
          hint: "Ouça o último substantivo.",
          explanation: "**Lemme check the app** = deixa eu ver o aplicativo.",
          correction: "You heard: **“Lemme check the app.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Kim",
          say: "Didja get a refund?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn14S6.mp3"),
          options: [
            "Yes, I'm a refund.",
            "I'm getting a flight.",
            "Not yet. They said it takes a week.",
          ],
          correctAnswer: "Not yet. They said it takes a week.",
          hint: "Didja = did you.",
          explanation: "**Not yet** = ainda não.",
          correction: "The best reply is **“Not yet. They said it takes a week.”**",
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

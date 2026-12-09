import createLessonScreen from "../../LessonScreen";

// Dating (B1-B2), aula 2 (Whatcha up to?). Set 7 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you up to this weekend?",
          real: "Whatcha up to this weekend?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn32S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn32S1R.mp3"),
          options: [
            "What are you up for this weekend?",
            "What are you up to this weekend?",
            "Where are you this weekend?",
          ],
          correctAnswer: "What are you up to this weekend?",
          reductions: [["what are you", "whatcha"]],
          hint: "What are you vira whatcha.",
          explanation: "**Whatcha up to?** = O que vai fazer?",
          correction: "You heard: **“What are you up to this weekend?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm kind of busy, sorry.",
          real: "I'm kinda busy, sorry.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn32S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn32S2R.mp3"),
          options: [
            "I'm kind of busy, sorry.",
            "I'm kind and busy, sorry.",
            "I'm very busy, sorry.",
          ],
          correctAnswer: "I'm kind of busy, sorry.",
          reductions: [["kind of", "kinda"]],
          hint: "Kind of vira kinda.",
          explanation: "**Kinda busy** = meio ocupado.",
          correction: "You heard: **“I'm kind of busy, sorry.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Let me know when you're free.",
          real: "Lemme know when you're free.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn32S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn32S3R.mp3"),
          options: [
            "Let me know when you're here.",
            "Let you know when I'm free.",
            "Let me know when you're free.",
          ],
          correctAnswer: "Let me know when you're free.",
          reductions: [["let me", "lemme"]],
          hint: "Let me vira lemme.",
          explanation: "Muito bem!",
          correction: "You heard: **“Let me know when you're free.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I gotcha. No worries.",
          transcript: "I gotcha. No **worries**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn32S4.mp3"),
          options: ["worry", "worries", "words"],
          correctAnswer: "worries",
          hint: "No worries = sem problema.",
          explanation: "**No worries** = sem problemas.",
          correction: "You heard: “I gotcha. No **worries**.”",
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
          say: "Wanna grab a drink sometime?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn32S5.mp3"),
          options: [
            "Wanna grab a drink sometime?",
            "Wanna grab a drink tonight?",
            "Wanna grab a bite sometime?",
          ],
          correctAnswer: "Wanna grab a drink sometime?",
          hint: "Ouça a última palavra.",
          explanation: "**Sometime** = qualquer dia.",
          correction: "You heard: **“Wanna grab a drink sometime?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Ryan",
          say: "Didja get home OK?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn32S6.mp3"),
          options: ["Home is OK.", "I got a home.", "Yeah, thanks for checking!"],
          correctAnswer: "Yeah, thanks for checking!",
          hint: "Didja = did you.",
          explanation: "**Thanks for checking** é carinhoso.",
          correction: "The best reply is **“Yeah, thanks for checking!”**",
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

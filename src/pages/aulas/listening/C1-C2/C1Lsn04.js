import createLessonScreen from "../../LessonScreen";

// Negotiating salary (C1-C2), aula 4 (Fast HR talk). Set 1 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to need you to sign this by Friday.",
          real: "We're gonna needja ta sign this by Friday.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn04S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn04S1R.mp3"),
          options: [
            "We're going to need you to send this by Friday.",
            "We're going to need you to sign this by Friday.",
            "We need you to sign this on Friday.",
            "We're going to need to sign this by Friday.",
          ],
          correctAnswer: "We're going to need you to sign this by Friday.",
          reductions: [["going to", "gonna"], ["need you", "needja"], ["to sign", "ta sign"]],
          hint: "Needja = need you.",
          explanation: "Ótimo!",
          correction: "You heard: **“We're going to need you to sign this by Friday.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What do you think about the package?",
          real: "Whaddaya think about the package?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn04S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn04S2R.mp3"),
          options: [
            "What do you think about the passage?",
            "What did you think about the package?",
            "What do you think about the patch?",
            "What do you think about the package?",
          ],
          correctAnswer: "What do you think about the package?",
          reductions: [["what do you", "whaddaya"]],
          hint: "Whaddaya = what do you.",
          explanation: "**Package** = pacote de remuneração.",
          correction: "You heard: **“What do you think about the package?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You should have asked for more.",
          real: "Ya shoulda asked for more.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn04S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn04S3R.mp3"),
          options: [
            "You should ask for more.",
            "You could have asked for more.",
            "You should have asked for more.",
            "You should have asked for it.",
          ],
          correctAnswer: "You should have asked for more.",
          reductions: [["you", "ya"], ["should have", "shoulda"]],
          hint: "Shoulda = should have.",
          explanation: "Muito bem!",
          correction: "You heard: **“You should have asked for more.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's kinda non-negotiable, I'm afraid.",
          transcript: "It's kinda non-negotiable, I'm **afraid**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn04S4.mp3"),
          options: ["afford", "affair", "afraid"],
          correctAnswer: "afraid",
          hint: "I'm afraid = infelizmente.",
          explanation: "**I'm afraid** aqui = infelizmente, lamento.",
          correction: "You heard: “It's kinda non-negotiable, I'm **afraid**.”",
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
          say: "Lemme loop in the comp team.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn04S5.mp3"),
          options: [
            "Lemme loop in the comp team.",
            "Let me loop in the comp team.",
            "Lemme look in the comp team.",
            "Lemme loop in the camp team.",
          ],
          correctAnswer: "Lemme loop in the comp team.",
          hint: "Loop in = incluir.",
          explanation: "**Comp team** = equipe de remuneração.",
          correction: "You heard: **“Lemme loop in the comp team.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "HR",
          say: "Ya got any questions about the benefits?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn04S6.mp3"),
          options: [
            "I got benefits.",
            "Yeah, when does health coverage kick in?",
            "Questions are free.",
            "No, ya.",
          ],
          correctAnswer: "Yeah, when does health coverage kick in?",
          hint: "Ya got = do you have.",
          explanation: "**Kick in** = começar a valer.",
          correction: "The best reply is **“Yeah, when does health coverage kick in?”**",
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

import createLessonScreen from "../../LessonScreen";

// Parties (A0-A1), aula 2 (Whatcha doin'?). Set 16 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you doing?",
          real: "Whatcha doin'?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn78S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn78S1R.mp3"),
          options: ["What are you drinking?", "What are you doing?", "Where are you going?"],
          correctAnswer: "What are you doing?",
          reductions: [["what are you", "whatcha"], ["doing", "doin'"]],
          hint: "What are you vira whatcha.",
          explanation: "**Whatcha doin'?** = O que você está fazendo?",
          correction: "You heard: **“What are you doing?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to dance?",
          real: "Wanna dance?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn78S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn78S2R.mp3"),
          options: ["Do you want to dance?", "Do you want a drink?", "Did you dance?"],
          correctAnswer: "Do you want to dance?",
          reductions: [["do you want to", "wanna"]],
          hint: "No inglês falado, do you some.",
          explanation: "**Wanna dance?** = Quer dançar?",
          correction: "You heard: **“Do you want to dance?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Let me get you a drink.",
          real: "Lemme getcha a drink.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn78S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn78S3R.mp3"),
          options: [
            "Let me get a drink.",
            "Let me give you a drink.",
            "Let me get you a drink.",
          ],
          correctAnswer: "Let me get you a drink.",
          reductions: [["let me", "lemme"], ["get you", "getcha"]],
          hint: "Get you vira getcha.",
          explanation: "**Getcha** = get you.",
          correction: "You heard: **“Let me get you a drink.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "This party is awesome!",
          transcript: "This party is **awesome**!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn78S4.mp3"),
          options: ["awful", "awesome", "always"],
          correctAnswer: "awesome",
          hint: "Quer dizer incrível.",
          explanation: "**Awesome** = incrível.",
          correction: "You heard: “This party is **awesome**!”",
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
          say: "I gotta go, it's late.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn78S5.mp3"),
          options: ["I gotta go, it's late.", "I gotta go, I'm late.", "I got it, it's late."],
          correctAnswer: "I gotta go, it's late.",
          hint: "Ele está indo embora.",
          explanation: "**I gotta go** = preciso ir.",
          correction: "You heard: **“I gotta go, it's late.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Tom",
          say: "Whatcha drinking?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn78S6.mp3"),
          options: ["I'm dancing.", "At the party.", "Just some juice."],
          correctAnswer: "Just some juice.",
          hint: "Ele pergunta o que você está bebendo.",
          explanation: "**Just some juice** = só um suco.",
          correction: "The best reply is **“Just some juice.”**",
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

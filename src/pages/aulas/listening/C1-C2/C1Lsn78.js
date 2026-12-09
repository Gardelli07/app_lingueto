import createLessonScreen from "../../LessonScreen";

// Final review (C1-C2), aula 3 (Real life under pressure (sets 9–13)). Set 16 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o advogado recomenda?",
          lines: [
            { who: "Lawyer", speaker: 0, text: "Don't say anything on social media until this is settled." },
            { who: "Marcus", speaker: 1, text: "Not even to defend myself?" },
            { who: "Lawyer", speaker: 0, text: "Especially not that." },
            { who: "Marcus", speaker: 1, text: "Understood." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn78S1.mp3"),
          options: [
            "Post a public defense.",
            "Sue immediately.",
            "Delete his accounts.",
            "Stay silent on social media.",
          ],
          correctAnswer: "Stay silent on social media.",
          hint: "Don't say anything on social media.",
          explanation: "Isso! **Não postar nada**.",
          correction: "A resposta é **Stay silent on social media.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's keep this under wraps.",
          transcript: "Let's keep this under **wraps**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn78S2.mp3"),
          options: ["raps", "rats", "wraps"],
          correctAnswer: "wraps",
          hint: "Under wraps = em segredo.",
          explanation: "**Under wraps** = em sigilo.",
          correction: "You heard: “Let's keep this under **wraps**.”",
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
          say: "The results aren't conclusive yet.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn78S3.mp3"),
          options: [
            "When will we know more?",
            "Results are conclusive.",
            "Yet is not.",
            "OK, bye.",
          ],
          correctAnswer: "When will we know more?",
          hint: "Ainda não há resposta.",
          explanation: "Perguntar o próximo passo é natural.",
          correction: "The best reply is **“When will we know more?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm not going to sugarcoat it.",
          real: "I'm not gonna sugarcoat it.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn78S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn78S4R.mp3"),
          options: [
            "I'm not going to sugar it.",
            "I'm not going to sugarcoat it.",
            "I won't sugarcoat it.",
            "I'm not going to sugarcoat this.",
          ],
          correctAnswer: "I'm not going to sugarcoat it.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "**Sugarcoat** = dourar a pílula.",
          correction: "You heard: **“I'm not going to sugarcoat it.”**",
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
          say: "It's a bit of a gray area.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn78S5.mp3"),
          options: [
            "It's a bit of a great area.",
            "It's a bit of a gray era.",
            "It's a bit of a gray area.",
            "It was a bit of a gray area.",
          ],
          correctAnswer: "It's a bit of a gray area.",
          hint: "Gray area = zona cinzenta.",
          explanation: "**Gray area** = zona cinzenta.",
          correction: "You heard: **“It's a bit of a gray area.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Onde eles estão?",
          lines: [
            { who: "Announcer", speaker: 0, text: "Ladies and gentlemen, we are experiencing some turbulence. Please return to your seats." },
            { who: "Vera", speaker: 1, text: "I hate this part." },
            { who: "Announcer", speaker: 0, text: "Please fasten your seatbelts." },
            { who: "Vera", speaker: 1, text: "Already done." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn78S6.mp3"),
          options: ["On a train.", "On a plane.", "On a boat.", "In a car."],
          correctAnswer: "On a plane.",
          hint: "Turbulence e seatbelts.",
          explanation: "Isso! **No avião**.",
          correction: "A resposta é **On a plane.**",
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

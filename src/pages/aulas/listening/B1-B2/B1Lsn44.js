import createLessonScreen from "../../LessonScreen";

// Customer service (B1-B2), aula 4 (Lemme check that for ya). Set 9 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Let me check that for you.",
          real: "Lemme check that for ya.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn44S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn44S1R.mp3"),
          options: [
            "Let me check that for now.",
            "Let me check that for you.",
            "Let's check that for you.",
          ],
          correctAnswer: "Let me check that for you.",
          reductions: [["let me", "lemme"], ["you", "ya"]],
          hint: "Let me vira lemme e you vira ya.",
          explanation: "**Lemme check that for ya** = deixa eu verificar para você.",
          correction: "You heard: **“Let me check that for you.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Could you give me your order number?",
          real: "Couldja gimme your order number?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn44S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn44S2R.mp3"),
          options: [
            "Could you give me your order number?",
            "Could you give me your phone number?",
            "Can you give me your order number?",
          ],
          correctAnswer: "Could you give me your order number?",
          reductions: [["could you", "couldja"], ["give me", "gimme"]],
          hint: "Could you vira couldja.",
          explanation: "**Couldja gimme** = could you give me.",
          correction: "You heard: **“Could you give me your order number?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to have to transfer you.",
          real: "I'm gonna hafta transfer ya.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn44S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn44S3R.mp3"),
          options: [
            "I'm going to transfer you now.",
            "I have to transfer you.",
            "I'm going to have to transfer you.",
          ],
          correctAnswer: "I'm going to have to transfer you.",
          reductions: [["going to", "gonna"], ["have to", "hafta"], ["you", "ya"]],
          hint: "Três reduções.",
          explanation: "Ótimo!",
          correction: "You heard: **“I'm going to have to transfer you.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Gimme one sec.",
          transcript: "Gimme one **sec**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn44S4.mp3"),
          options: ["sick", "sec", "set"],
          correctAnswer: "sec",
          hint: "Forma curta de second.",
          explanation: "**One sec** = um segundo.",
          correction: "You heard: “Gimme one **sec**.”",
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
          say: "Didja get my email?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn44S5.mp3"),
          options: ["Didja get my email?", "Did you get my email?", "Didja get my mail?"],
          correctAnswer: "Didja get my email?",
          hint: "Ouça o começo e o fim.",
          explanation: "**Didja** = did you.",
          correction: "You heard: **“Didja get my email?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Agent",
          say: "Whatcha calling about today?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn44S6.mp3"),
          options: [
            "I'm calling today.",
            "Whatcha is a word.",
            "My bill. I think there's a mistake.",
          ],
          correctAnswer: "My bill. I think there's a mistake.",
          hint: "Whatcha = what are you.",
          explanation: "Dizer o motivo direto é o certo.",
          correction: "The best reply is **“My bill. I think there's a mistake.”**",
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

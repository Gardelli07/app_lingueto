import createLessonScreen from "../../LessonScreen";

// Accents of the english-speaking world (C1-C2), aula 4 (Southern US English). Set 15 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a moça sulista oferece?",
          lines: [
            { who: "Lou", speaker: 0, text: "Y'all look hungry. Come on in, I made biscuits and gravy." },
            { who: "Ana", speaker: 1, text: "That's so kind! What's gravy?" },
            { who: "Lou", speaker: 0, text: "Oh, honey, you're in for a treat." },
            { who: "Ana", speaker: 1, text: "OK!" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn74S1.mp3"),
          options: [
            "A ride to the airport.",
            "A job.",
            "A room to rent.",
            "A meal at her house.",
          ],
          correctAnswer: "A meal at her house.",
          hint: "Come on in e biscuits.",
          explanation: "Isso! **Uma refeição na casa dela**.",
          correction: "A resposta é **A meal at her house.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Y'all come back now.",
          transcript: "**Y'all** come back now.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn74S2.mp3"),
          options: ["You'll", "Y'all", "Yell"],
          correctAnswer: "Y'all",
          hint: "Y'all = vocês (sul dos EUA).",
          explanation: "**Y'all** = you all.",
          correction: "You heard: “**Y'all** come back now.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lou",
          say: "I'm fixin' to head to the store. Need anything?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn74S3.mp3"),
          options: [
            "Just some milk, if it's no trouble.",
            "Fix the store.",
            "I'm heading.",
            "Head is a body part.",
          ],
          correctAnswer: "Just some milk, if it's no trouble.",
          hint: "Fixin' to = prestes a.",
          explanation: "**Fixing to** = estar prestes a.",
          correction: "The best reply is **“Just some milk, if it's no trouble.”**",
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
          question: "Qual é o clima da conversa?",
          lines: [
            { who: "Lou", speaker: 0, text: "Bless your heart, you got lost again?" },
            { who: "Ana", speaker: 1, text: "Every single time." },
            { who: "Lou", speaker: 0, text: "Sit down, have some sweet tea." },
            { who: "Ana", speaker: 1, text: "Don't mind if I do." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn74S4.mp3"),
          options: ["Hostile.", "Warm and friendly.", "Formal and cold.", "Tense."],
          correctAnswer: "Warm and friendly.",
          hint: "Sweet tea e bless your heart.",
          explanation: "Isso! **Caloroso e amigável**.",
          correction: "A resposta é **Warm and friendly.**",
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
          say: "It's hotter than blazes out there.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn74S5.mp3"),
          options: [
            "It's hotter than glazes out there.",
            "It's hotter than places out there.",
            "It's hotter than blazes out there.",
            "It was hotter than blazes out there.",
          ],
          correctAnswer: "It's hotter than blazes out there.",
          hint: "Expressão sulista: muito quente.",
          explanation: "**Hotter than blazes** = um calor infernal.",
          correction: "You heard: **“It's hotter than blazes out there.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I might could help you with that.",
          real: "I might could help ya with that.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn74S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn74S6R.mp3"),
          options: [
            "I might help you with that.",
            "I might could help you with that.",
            "I could help you with that.",
            "I might could help you with this.",
          ],
          correctAnswer: "I might could help you with that.",
          reductions: [["you", "ya"]],
          hint: "Might could é típico do sul dos EUA.",
          explanation: "**Might could** = talvez possa (dialeto sulista).",
          correction: "You heard: **“I might could help you with that.”**",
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

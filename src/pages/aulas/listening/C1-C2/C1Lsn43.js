import createLessonScreen from "../../LessonScreen";

// Legal & contracts (C1-C2), aula 3 (A call with a lawyer). Set 9 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a advogada recomenda?",
          lines: [
            { who: "Lawyer", speaker: 0, text: "Don't sign anything until I've reviewed it." },
            { who: "Marcus", speaker: 1, text: "They want an answer by tomorrow." },
            { who: "Lawyer", speaker: 0, text: "That's a pressure tactic. Ask for a week." },
            { who: "Marcus", speaker: 1, text: "And if they say no?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn43S1.mp3"),
          options: [
            "Sign immediately.",
            "Ignore the company.",
            "Ask for more time and don't sign yet.",
            "Sue the company.",
          ],
          correctAnswer: "Ask for more time and don't sign yet.",
          hint: "Don't sign e ask for a week.",
          explanation: "Isso! **Pedir mais tempo** e não assinar ainda.",
          correction: "A resposta é **Ask for more time and don't sign yet.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lawyer",
          say: "What's your main concern?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn43S2.mp3"),
          options: [
            "The non-compete clause. Two years seems excessive.",
            "Concern is my name.",
            "I'm concerned.",
            "Main is first.",
          ],
          correctAnswer: "The non-compete clause. Two years seems excessive.",
          hint: "Ela pergunta sua preocupação.",
          explanation: "Ser específico ajuda a advogada.",
          correction: "The best reply is **“The non-compete clause. Two years seems excessive.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That's a pressure tactic.",
          transcript: "That's a pressure **tactic**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn43S3.mp3"),
          options: ["tactic", "tactile", "attic"],
          correctAnswer: "tactic",
          hint: "Tactic = tática.",
          explanation: "**Pressure tactic** = tática de pressão.",
          correction: "You heard: “That's a pressure **tactic**.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a opinião da advogada sobre a cláusula?",
          lines: [
            { who: "Marcus", speaker: 0, text: "Is the non-compete even enforceable?" },
            { who: "Lawyer", speaker: 1, text: "In this state, barely. Courts rarely uphold anything over a year." },
            { who: "Marcus", speaker: 0, text: "So I can ignore it?" },
            { who: "Lawyer", speaker: 1, text: "I wouldn't ignore it, but you have leverage." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn43S4.mp3"),
          options: [
            "It's fully enforceable.",
            "It's illegal and can be ignored.",
            "It's weak, but don't ignore it.",
            "She has no opinion.",
          ],
          correctAnswer: "It's weak, but don't ignore it.",
          hint: "Barely e I wouldn't ignore it.",
          explanation: "Isso! **Fraca, mas não ignore**.",
          correction: "A resposta é **It's weak, but don't ignore it.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lawyer",
          say: "My hourly rate is three-fifty. Shall I proceed?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn43S5.mp3"),
          options: [
            "Proceed is a verb.",
            "Yes, but cap it at five hours for now.",
            "Three-fifty what?",
            "I'll proceed.",
          ],
          correctAnswer: "Yes, but cap it at five hours for now.",
          hint: "Ela informa o valor e pede autorização.",
          explanation: "Autorizar com um limite é prudente.",
          correction: "The best reply is **“Yes, but cap it at five hours for now.”**",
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
          say: "I'd advise against signing.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn43S6.mp3"),
          options: [
            "I'd advise you against signing.",
            "I'd advice against signing.",
            "I'd advise against singing.",
            "I'd advise against signing.",
          ],
          correctAnswer: "I'd advise against signing.",
          hint: "Advise against = desaconselhar.",
          explanation: "**Advise against** = desaconselhar.",
          correction: "You heard: **“I'd advise against signing.”**",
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

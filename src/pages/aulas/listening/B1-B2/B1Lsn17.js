import createLessonScreen from "../../LessonScreen";

// Bank & bills (B1-B2), aula 2 (Balances, fees, due dates). Set 4 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Your balance is two thousand three hundred.",
          transcript: "Your balance is two **thousand** three hundred.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn17S1.mp3"),
          options: ["thousands", "thousand", "house"],
          correctAnswer: "thousand",
          hint: "É uma ordem de grandeza.",
          explanation: "**Two thousand three hundred** = 2.300.",
          correction: "You heard: “Your balance is two **thousand** three hundred.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The payment is due on the fifteenth.",
          transcript: "The payment is due on the **fifteenth**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn17S2.mp3"),
          options: ["fifteenth", "fifty", "fifth"],
          correctAnswer: "fifteenth",
          hint: "É uma data no meio do mês.",
          explanation: "**The fifteenth** = dia 15.",
          correction: "You heard: “The payment is due on the **fifteenth**.”",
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
          say: "There's a thirty-five dollar late fee.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn17S3.mp3"),
          options: [
            "There's a thirty-five dollar flat fee.",
            "There's a twenty-five dollar late fee.",
            "There's a thirty-five dollar late fee.",
          ],
          correctAnswer: "There's a thirty-five dollar late fee.",
          hint: "Ouça o número e o tipo de taxa.",
          explanation: "**Late fee** = multa por atraso.",
          correction: "You heard: **“There's a thirty-five dollar late fee.”**",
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
          say: "The interest rate is four point five percent.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn17S4.mp3"),
          options: [
            "The interest rate is five point four percent.",
            "The interest rate is four point five percent.",
            "The interest rate is four point nine percent.",
          ],
          correctAnswer: "The interest rate is four point five percent.",
          hint: "Ouça os números na ordem.",
          explanation: "**Four point five percent** = 4,5%.",
          correction: "You heard: **“The interest rate is four point five percent.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto a Sofia pagou na conta de luz?",
          lines: [
            { who: "Sofia", speaker: 0, text: "My electricity bill was a hundred and twelve dollars this month." },
            { who: "Tom", speaker: 1, text: "That's high!" },
            { who: "Sofia", speaker: 0, text: "Last month it was only eighty." },
            { who: "Tom", speaker: 1, text: "It's the air conditioning." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn17S5.mp3"),
          options: ["$112.", "$80.", "$120."],
          correctAnswer: "$112.",
          hint: "Ouça o valor deste mês.",
          explanation: "Isso! **A hundred and twelve** = 112.",
          correction: "A resposta é **$112.**",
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
          say: "Can you lend me fifty bucks until Friday?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn17S6.mp3"),
          options: [
            "Fifty bucks is a deer.",
            "I lent it on Friday.",
            "Sure, but I need it back by Friday.",
          ],
          correctAnswer: "Sure, but I need it back by Friday.",
          hint: "Bucks = dólares na gíria.",
          explanation: "Emprestar com um prazo claro é sensato.",
          correction: "The best reply is **“Sure, but I need it back by Friday.”**",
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

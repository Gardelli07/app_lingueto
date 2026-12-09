import createLessonScreen from "../../LessonScreen";

// Cars & repairs (B1-B2), aula 2 (Quotes and estimates). Set 6 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The total comes to four eighty.",
          transcript: "The total comes to four **eighty**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn27S1.mp3"),
          options: ["eighty", "eighteen", "eight"],
          correctAnswer: "eighty",
          hint: "Ty no final.",
          explanation: "**Four eighty** = 480.",
          correction: "You heard: “The total comes to four **eighty**.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "New tires are about a hundred and twenty each.",
          transcript: "New tires are about a hundred and **twenty** each.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn27S2.mp3"),
          options: ["twelve", "plenty", "twenty"],
          correctAnswer: "twenty",
          hint: "É o preço de cada pneu.",
          explanation: "**A hundred and twenty each** = 120 cada.",
          correction: "You heard: “New tires are about a hundred and **twenty** each.”",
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
          say: "It needs an oil change every five thousand miles.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn27S3.mp3"),
          options: [
            "It needs an oil change every nine thousand miles.",
            "It needs an oil change every five thousand miles.",
            "It needs an oil change every five hundred miles.",
          ],
          correctAnswer: "It needs an oil change every five thousand miles.",
          hint: "Ouça o número e thousand ou hundred.",
          explanation: "**Every five thousand miles** = a cada 5 mil milhas.",
          correction: "You heard: **“It needs an oil change every five thousand miles.”**",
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
          say: "Labor is sixty-five an hour.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn27S4.mp3"),
          options: [
            "Labor is sixty-five an hour.",
            "Labor is seventy-five an hour.",
            "Labor is sixty-five a day.",
          ],
          correctAnswer: "Labor is sixty-five an hour.",
          hint: "Labor é a mão de obra.",
          explanation: "**Sixty-five an hour** = 65 por hora.",
          correction: "You heard: **“Labor is sixty-five an hour.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto custa o conserto no total?",
          lines: [
            { who: "Mechanic", speaker: 0, text: "Parts are two hundred, and labor is a hundred and fifty." },
            { who: "Greg", speaker: 1, text: "So three fifty total?" },
            { who: "Mechanic", speaker: 0, text: "Plus tax. About three seventy-five." },
            { who: "Greg", speaker: 1, text: "OK, go ahead." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn27S5.mp3"),
          options: ["$350.", "$200.", "About $375."],
          correctAnswer: "About $375.",
          hint: "Ele acrescenta o imposto no final.",
          explanation: "Isso! Com imposto, **cerca de 375**.",
          correction: "A resposta é **About $375.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mechanic",
          say: "Do you want me to go ahead with the repair?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn27S6.mp3"),
          options: [
            "Ahead is a direction.",
            "Yes, but call me if it goes over four hundred.",
            "I repaired it.",
          ],
          correctAnswer: "Yes, but call me if it goes over four hundred.",
          hint: "Ele pede autorização.",
          explanation: "Autorizar com um limite é sensato.",
          correction: "The best reply is **“Yes, but call me if it goes over four hundred.”**",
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

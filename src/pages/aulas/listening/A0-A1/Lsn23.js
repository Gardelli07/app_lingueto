import createLessonScreen from "../../LessonScreen";

// Airport (A0-A1), aula 2 (Gates and flights (thirteen/thirty)). Set 5 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Flight two-thirty is boarding now.",
          transcript: "Flight two-**thirty** is boarding now.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn23S1.mp3"),
          options: ["thirteen", "dirty", "thirty"],
          correctAnswer: "thirty",
          hint: "Ty no final: dezenas.",
          explanation: "**Two-thirty** = 230.",
          correction: "You heard: “Flight two-**thirty** is boarding now.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please go to gate thirteen.",
          transcript: "Please go to gate **thirteen**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn23S2.mp3"),
          options: ["thirty", "thirteen", "three"],
          correctAnswer: "thirteen",
          hint: "Teen no final, com som forte.",
          explanation: "**Thirteen** = treze.",
          correction: "You heard: “Please go to gate **thirteen**.”",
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
          say: "Gate fourteen is on the left.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn23S3.mp3"),
          options: [
            "Gate fourteen is on the left.",
            "Gate forty is on the left.",
            "Gate fourteen is on the right.",
          ],
          correctAnswer: "Gate fourteen is on the left.",
          hint: "Ouça o número e a direção.",
          explanation: "**Fourteen** = catorze.",
          correction: "You heard: **“Gate fourteen is on the left.”**",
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
          say: "Boarding starts at nine forty.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn23S4.mp3"),
          options: [
            "Boarding starts at nine fourteen.",
            "Boarding starts at five forty.",
            "Boarding starts at nine forty.",
          ],
          correctAnswer: "Boarding starts at nine forty.",
          hint: "Ouça o horário inteiro.",
          explanation: "**Nine forty** = 9h40.",
          correction: "You heard: **“Boarding starts at nine forty.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o portão do voo?",
          lines: [
            { who: "Dan", speaker: 0, text: "Excuse me, what gate is flight seventeen?" },
            { who: "Agent", speaker: 1, text: "Gate seventy, on the left." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn23S5.mp3"),
          options: ["Gate seventeen.", "Gate seventy.", "Gate seven."],
          correctAnswer: "Gate seventy.",
          hint: "O voo é 17, mas o portão é outro número.",
          explanation: "Isso! O voo é o 17, e o portão é o **70**.",
          correction: "A resposta é **Gate seventy.**",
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
          say: "How many bags do you have?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn23S6.mp3"),
          options: ["Just one.", "It's heavy.", "Gate ten."],
          correctAnswer: "Just one.",
          hint: "Ela quer um número.",
          explanation: "**Just one** = Só uma.",
          correction: "The best reply is **“Just one.”**",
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

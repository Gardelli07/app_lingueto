import createLessonScreen from "../../LessonScreen";

// Small talk (A0-A1), aula 2 (Temperatures and the forecast). Set 12 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's ninety degrees today!",
          transcript: "It's **ninety** degrees today!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn58S1.mp3"),
          options: ["ninety", "nineteen", "nine"],
          correctAnswer: "ninety",
          hint: "Ty no final: dezenas.",
          explanation: "**Ninety degrees** = 90 graus Fahrenheit (cerca de 32 °C).",
          correction: "You heard: “It's **ninety** degrees today!”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Tomorrow it's going to be fifteen degrees.",
          transcript: "Tomorrow it's going to be **fifteen** degrees.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn58S2.mp3"),
          options: ["fifty", "sixteen", "fifteen"],
          correctAnswer: "fifteen",
          hint: "Teen no final.",
          explanation: "**Fifteen** = quinze.",
          correction: "You heard: “Tomorrow it's going to be **fifteen** degrees.”",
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
          say: "There's a seventy percent chance of rain.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn58S3.mp3"),
          options: [
            "There's a seventeen percent chance of rain.",
            "There's a seventy percent chance of rain.",
            "There's a seventy percent chance of snow.",
          ],
          correctAnswer: "There's a seventy percent chance of rain.",
          hint: "Ouça o número e o tipo de tempo.",
          explanation: "**Chance of rain** = chance de chuva.",
          correction: "You heard: **“There's a seventy percent chance of rain.”**",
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
          say: "It's going to snow on Friday.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn58S4.mp3"),
          options: [
            "It's going to snow on Friday.",
            "It's going to snow on Sunday.",
            "It's going to stop on Friday.",
          ],
          correctAnswer: "It's going to snow on Friday.",
          hint: "Ouça o verbo e o dia.",
          explanation: "**Snow** = neve.",
          correction: "You heard: **“It's going to snow on Friday.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a temperatura amanhã?",
          lines: [
            { who: "Paul", speaker: 0, text: "How hot is it going to be tomorrow?" },
            { who: "Linda", speaker: 1, text: "About eighty-five." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn58S5.mp3"),
          options: ["About 58 degrees.", "About 95 degrees.", "About 85 degrees."],
          correctAnswer: "About 85 degrees.",
          hint: "Ouça os dois números.",
          explanation: "Isso! **Eighty-five**.",
          correction: "A resposta é **About 85 degrees.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Paul",
          say: "It's so cold today!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn58S6.mp3"),
          options: ["Yes, it's sunny.", "I know! Twenty degrees!", "I'm hot."],
          correctAnswer: "I know! Twenty degrees!",
          hint: "Ele comenta o frio.",
          explanation: "Concordar com **I know!** é o normal no small talk.",
          correction: "The best reply is **“I know! Twenty degrees!”**",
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

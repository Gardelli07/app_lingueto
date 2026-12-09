import createLessonScreen from "../../LessonScreen";

// Business meetings (C1-C2), aula 3 (Figures and percentages at speed). Set 2 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Churn dropped to four point two percent.",
          transcript: "Churn dropped to **four** point two percent.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn08S1.mp3"),
          options: ["forty", "fourth", "four"],
          correctAnswer: "four",
          hint: "É parte de um número decimal.",
          explanation: "**Four point two** = 4,2%.",
          correction: "You heard: “Churn dropped to **four** point two percent.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We're projecting one point eight million.",
          transcript: "We're projecting one point **eight** million.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn08S2.mp3"),
          options: ["eight", "eighty", "late"],
          correctAnswer: "eight",
          hint: "É parte do valor projetado.",
          explanation: "**One point eight million** = 1,8 milhão.",
          correction: "You heard: “We're projecting one point **eight** million.”",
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
          say: "Q3 revenue came in at twelve point six million.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn08S3.mp3"),
          options: [
            "Q3 revenue came in at twenty point six million.",
            "Q3 revenue came in at twelve point six million.",
            "Q3 revenue came in at twelve point sixty million.",
            "Q2 revenue came in at twelve point six million.",
          ],
          correctAnswer: "Q3 revenue came in at twelve point six million.",
          hint: "Ouça o trimestre e os números.",
          explanation: "**Twelve point six million** = 12,6 milhões.",
          correction: "You heard: **“Q3 revenue came in at twelve point six million.”**",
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
          say: "That's a seventeen percent year-over-year increase.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn08S4.mp3"),
          options: [
            "That's a seventy percent year-over-year increase.",
            "That's a seventeen percent year-over-year increase.",
            "That's a seventeen percent month-over-month increase.",
            "That's a seventeen percent year-over-year decrease.",
          ],
          correctAnswer: "That's a seventeen percent year-over-year increase.",
          hint: "Ouça número, período e direção.",
          explanation: "**Year-over-year** = em relação ao ano anterior.",
          correction: "You heard: **“That's a seventeen percent year-over-year increase.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual foi o crescimento de usuários?",
          lines: [
            { who: "Analyst", speaker: 0, text: "Active users grew from two hundred thousand to two-fifty." },
            { who: "CEO", speaker: 1, text: "So twenty-five percent?" },
            { who: "Analyst", speaker: 0, text: "Exactly twenty-five." },
            { who: "CEO", speaker: 1, text: "Not bad at all." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn08S5.mp3"),
          options: ["25%.", "50%.", "20%.", "250%."],
          correctAnswer: "25%.",
          hint: "De 200 mil para 250 mil.",
          explanation: "Isso! **25%**.",
          correction: "A resposta é **25%.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "CEO",
          say: "Can you break that down by region?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn08S6.mp3"),
          options: [
            "Regions are broken.",
            "I broke it.",
            "Down is a direction.",
            "Sure. North America is about sixty percent of it.",
          ],
          correctAnswer: "Sure. North America is about sixty percent of it.",
          hint: "Break down = detalhar.",
          explanation: "Detalhar com um número responde direto.",
          correction: "The best reply is **“Sure. North America is about sixty percent of it.”**",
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

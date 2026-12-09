import createLessonScreen from "../../LessonScreen";

// Tech & startups (C1-C2), aula 4 (Growth metrics). Set 14 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Monthly active users hit two point three million.",
          transcript: "Monthly active users hit **two** point three million.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn69S1.mp3"),
          options: ["two", "ten", "too"],
          correctAnswer: "two",
          hint: "Parte do número decimal.",
          explanation: "**Two point three million** = 2,3 milhões.",
          correction: "You heard: “Monthly active users hit **two** point three million.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Churn is down to two percent.",
          transcript: "Churn is **down** to two percent.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn69S2.mp3"),
          options: ["done", "town", "down"],
          correctAnswer: "down",
          hint: "Down = caiu.",
          explanation: "**Churn** = taxa de cancelamento.",
          correction: "You heard: “Churn is **down** to two percent.”",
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
          say: "Our conversion rate is four point five percent.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn69S3.mp3"),
          options: [
            "Our conversion rate is five point four percent.",
            "Our conversion rate is four point five percent.",
            "Our conversation rate is four point five percent.",
            "Our conversion rate was four point five percent.",
          ],
          correctAnswer: "Our conversion rate is four point five percent.",
          hint: "Ouça os números na ordem.",
          explanation: "**Conversion rate** = taxa de conversão.",
          correction: "You heard: **“Our conversion rate is four point five percent.”**",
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
          say: "We grew forty percent quarter over quarter.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn69S4.mp3"),
          options: [
            "We grew forty percent quarter over quarter.",
            "We grew fourteen percent quarter over quarter.",
            "We grew forty percent year over year.",
            "We grow forty percent quarter over quarter.",
          ],
          correctAnswer: "We grew forty percent quarter over quarter.",
          hint: "Ouça número e período.",
          explanation: "**Quarter over quarter** = trimestre a trimestre.",
          correction: "You heard: **“We grew forty percent quarter over quarter.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto custa o cliente e quanto ele vale?",
          lines: [
            { who: "Investor", speaker: 0, text: "What's your CAC versus LTV?" },
            { who: "CEO", speaker: 1, text: "CAC is about thirty dollars, LTV around two-forty." },
            { who: "Investor", speaker: 0, text: "So an eight-to-one ratio." },
            { who: "CEO", speaker: 1, text: "Exactly." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn69S5.mp3"),
          options: [
            "CAC $240, LTV $30.",
            "CAC $13, LTV $240.",
            "CAC $30, LTV $24.",
            "CAC $30, LTV $240.",
          ],
          correctAnswer: "CAC $30, LTV $240.",
          hint: "Ouça os dois valores.",
          explanation: "Isso! **CAC 30, LTV 240**.",
          correction: "A resposta é **CAC $30, LTV $240.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Investor",
          say: "That ratio seems almost too good. How are you calculating it?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn69S6.mp3"),
          options: [
            "Calculators calculate.",
            "Too good is good.",
            "Fair question. It's based on twelve months of cohort data.",
            "Almost.",
          ],
          correctAnswer: "Fair question. It's based on twelve months of cohort data.",
          hint: "Ele desconfia dos números.",
          explanation: "Explicar a metodologia gera confiança.",
          correction: "The best reply is **“Fair question. It's based on twelve months of cohort data.”**",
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

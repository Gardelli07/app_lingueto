import createLessonScreen from "../../LessonScreen";

// Renting an apartment (B1-B2), aula 2 (Rent, deposit, dates). Set 2 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The rent is fourteen fifty a month.",
          transcript: "The rent is fourteen **fifty** a month.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn07S1.mp3"),
          options: ["fifteen", "fifth", "fifty"],
          correctAnswer: "fifty",
          hint: "É parte do valor do aluguel.",
          explanation: "**Fourteen fifty** = 1.450.",
          correction: "You heard: “The rent is fourteen **fifty** a month.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The deposit is two months' rent.",
          transcript: "The deposit is **two** months' rent.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn07S2.mp3"),
          options: ["ten", "two", "too"],
          correctAnswer: "two",
          hint: "É o número de meses.",
          explanation: "**Two months' rent** = dois meses de aluguel.",
          correction: "You heard: “The deposit is **two** months' rent.”",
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
          say: "The lease starts on September first.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn07S3.mp3"),
          options: [
            "The lease starts on September first.",
            "The lease starts on September third.",
            "The lease ends on September first.",
          ],
          correctAnswer: "The lease starts on September first.",
          hint: "Ouça o verbo e a data.",
          explanation: "**The lease starts** = o contrato começa.",
          correction: "You heard: **“The lease starts on September first.”**",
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
          say: "It's a twelve-month lease.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn07S4.mp3"),
          options: [
            "It's a twenty-month lease.",
            "It's a two-month lease.",
            "It's a twelve-month lease.",
          ],
          correctAnswer: "It's a twelve-month lease.",
          hint: "Ouça o número.",
          explanation: "**Twelve-month lease** = contrato de 12 meses.",
          correction: "You heard: **“It's a twelve-month lease.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto é o depósito?",
          lines: [
            { who: "Carlos", speaker: 0, text: "How much is the deposit?" },
            { who: "Landlord", speaker: 1, text: "It's one month's rent, so eighteen hundred." },
            { who: "Carlos", speaker: 0, text: "Eighteen hundred? OK." },
            { who: "Landlord", speaker: 1, text: "And you get it back when you move out." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn07S5.mp3"),
          options: ["$1,080.", "$1,800.", "$800."],
          correctAnswer: "$1,800.",
          hint: "Eighteen hundred = 18 vezes cem.",
          explanation: "Isso! **Eighteen hundred** = 1.800.",
          correction: "A resposta é **$1,800.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Landlord",
          say: "Rent is due on the first of every month.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn07S6.mp3"),
          options: ["Can I pay online?", "Yes, it's the first apartment.", "I'm due tomorrow."],
          correctAnswer: "Can I pay online?",
          hint: "Ele explica quando pagar.",
          explanation: "Perguntar como pagar é a reação natural.",
          correction: "The best reply is **“Can I pay online?”**",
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

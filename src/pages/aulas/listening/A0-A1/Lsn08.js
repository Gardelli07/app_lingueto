import createLessonScreen from "../../LessonScreen";

// Café & restaurant (A0-A1), aula 2 (Menu prices and the bill). Set 2 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The sandwich is eight dollars.",
          transcript: "The sandwich is **eight** dollars.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn08S1.mp3"),
          options: ["eighty", "late", "eight"],
          correctAnswer: "eight",
          hint: "É um preço barato de sanduíche.",
          explanation: "**Eight** = oito.",
          correction: "You heard: “The sandwich is **eight** dollars.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Your total is fifteen dollars.",
          transcript: "Your total is **fifteen** dollars.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn08S2.mp3"),
          options: ["fifty", "fifteen", "sixteen"],
          correctAnswer: "fifteen",
          hint: "Teen no final: entre 13 e 19.",
          explanation: "**Fifteen** = quinze.",
          correction: "You heard: “Your total is **fifteen** dollars.”",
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
          say: "That's twelve fifty.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn08S3.mp3"),
          options: ["That's twelve fifty.", "That's twenty fifty.", "That's twelve fifteen."],
          correctAnswer: "That's twelve fifty.",
          hint: "Ouça o primeiro número com atenção.",
          explanation: "**Twelve fifty** = 12,50.",
          correction: "You heard: **“That's twelve fifty.”**",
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
          say: "The soup is four dollars.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn08S4.mp3"),
          options: [
            "The soap is four dollars.",
            "The soup is forty dollars.",
            "The soup is four dollars.",
          ],
          correctAnswer: "The soup is four dollars.",
          hint: "É uma comida, e o preço é baixo.",
          explanation: "**Soup** = sopa.",
          correction: "You heard: **“The soup is four dollars.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto custa o suco?",
          lines: [
            { who: "Ben", speaker: 0, text: "How much is the orange juice?" },
            { who: "Waitress", speaker: 1, text: "It's three dollars." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn08S5.mp3"),
          options: ["Thirty dollars.", "Three dollars.", "Thirteen dollars."],
          correctAnswer: "Three dollars.",
          hint: "A garçonete responde com um número pequeno.",
          explanation: "Isso! **Three dollars** = três dólares.",
          correction: "A resposta é **Three dollars.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waitress",
          say: "That's ten dollars, please.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn08S6.mp3"),
          options: ["Here you go.", "I'm ten.", "Yes, it's good."],
          correctAnswer: "Here you go.",
          hint: "Ela está cobrando.",
          explanation: "**Here you go** = Aqui está.",
          correction: "The best reply is **“Here you go.”**",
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

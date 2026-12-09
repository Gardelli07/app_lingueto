import createLessonScreen from "../../LessonScreen";

// Customer service (B1-B2), aula 2 (Returning an online order). Set 9 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Fiona quer devolver o produto?",
          lines: [
            { who: "Agent", speaker: 0, text: "What's the reason for the return?" },
            { who: "Fiona", speaker: 1, text: "The jacket is the wrong size. I ordered a medium and got a large." },
            { who: "Agent", speaker: 0, text: "I'm sorry. Would you like an exchange or a refund?" },
            { who: "Fiona", speaker: 1, text: "An exchange, please." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn42S1.mp3"),
          options: ["It's the wrong size.", "It's damaged.", "It's the wrong color."],
          correctAnswer: "It's the wrong size.",
          hint: "Ouça a reason.",
          explanation: "Isso! **Wrong size**.",
          correction: "A resposta é **It's the wrong size.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Print the return label and drop it off at any post office.",
          transcript: "Print the return **label** and drop it off at any post office.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn42S2.mp3"),
          options: ["table", "level", "label"],
          correctAnswer: "label",
          hint: "É a etiqueta.",
          explanation: "**Return label** = etiqueta de devolução.",
          correction: "You heard: “Print the return **label** and drop it off at any post office.”",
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
          say: "Would you like an exchange or a refund?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn42S3.mp3"),
          options: [
            "Yes, both.",
            "An exchange, please. Same jacket in medium.",
            "I'd like a jacket.",
          ],
          correctAnswer: "An exchange, please. Same jacket in medium.",
          hint: "É uma escolha.",
          explanation: "Escolher e especificar é perfeito.",
          correction: "The best reply is **“An exchange, please. Same jacket in medium.”**",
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
          question: "O que está acontecendo?",
          lines: [
            { who: "Agent", speaker: 0, text: "I've sent the return label to your email." },
            { who: "Fiona", speaker: 1, text: "Got it. Do I need the original box?" },
            { who: "Agent", speaker: 0, text: "Any box is fine." },
            { who: "Fiona", speaker: 1, text: "Great." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn42S4.mp3"),
          options: [
            "Fiona is returning an online order.",
            "Fiona is buying a box.",
            "Fiona is sending a gift.",
          ],
          correctAnswer: "Fiona is returning an online order.",
          hint: "Return label e caixa.",
          explanation: "Isso! Ela está **devolvendo uma compra online**.",
          correction: "A resposta é **Fiona is returning an online order.**",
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
          say: "You'll get an email once we receive it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn42S5.mp3"),
          options: [
            "You'll get an email when we send it.",
            "You'll get a mail once we receive it.",
            "You'll get an email once we receive it.",
          ],
          correctAnswer: "You'll get an email once we receive it.",
          hint: "Ouça o verbo final.",
          explanation: "**Once we receive it** = assim que recebermos.",
          correction: "You heard: **“You'll get an email once we receive it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "It's going to take about a week.",
          real: "It's gonna take about a week.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn42S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn42S6R.mp3"),
          options: [
            "It's going to take about a month.",
            "It's going to take about a week.",
            "It takes about a week.",
          ],
          correctAnswer: "It's going to take about a week.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“It's going to take about a week.”**",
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

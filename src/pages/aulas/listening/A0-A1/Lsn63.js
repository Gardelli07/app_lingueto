import createLessonScreen from "../../LessonScreen";

// Supermarket & money (A0-A1), aula 2 (Change and prices). Set 13 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Here's your change: four dollars.",
          transcript: "Here's your **change**: four dollars.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn63S1.mp3"),
          options: ["chance", "change", "chain"],
          correctAnswer: "change",
          hint: "É o dinheiro que volta.",
          explanation: "**Change** = troco.",
          correction: "You heard: “Here's your **change**: four dollars.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The apples are two for five dollars.",
          transcript: "The apples are **two** for five dollars.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn63S2.mp3"),
          options: ["two", "ten", "too"],
          correctAnswer: "two",
          hint: "É uma promoção de quantidade.",
          explanation: "**Two for five** = dois por cinco.",
          correction: "You heard: “The apples are **two** for five dollars.”",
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
          say: "Milk is three twenty-nine.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn63S3.mp3"),
          options: [
            "Milk is three ninety-two.",
            "Milk is two twenty-nine.",
            "Milk is three twenty-nine.",
          ],
          correctAnswer: "Milk is three twenty-nine.",
          hint: "Ouça os números na ordem.",
          explanation: "**Three twenty-nine** = 3,29.",
          correction: "You heard: **“Milk is three twenty-nine.”**",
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
          say: "That comes to forty-six dollars.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn63S4.mp3"),
          options: [
            "That comes to sixty-four dollars.",
            "That comes to forty-six dollars.",
            "That comes to forty-six cents.",
          ],
          correctAnswer: "That comes to forty-six dollars.",
          hint: "Ouça o número e a moeda.",
          explanation: "**Comes to** = dá, totaliza.",
          correction: "You heard: **“That comes to forty-six dollars.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto de troco a Rosa recebe?",
          lines: [
            { who: "Cashier", speaker: 0, text: "It's eighteen dollars." },
            { who: "Rosa", speaker: 1, text: "Here's twenty." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn63S5.mp3"),
          options: ["Two dollars.", "Twelve dollars.", "Eight dollars."],
          correctAnswer: "Two dollars.",
          hint: "Faça a conta: 20 menos 18.",
          explanation: "Isso! 20 − 18 = **2 dólares** de troco.",
          correction: "A resposta é **Two dollars.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Cashier",
          say: "Do you have a dollar? I don't have change.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn63S6.mp3"),
          options: ["No, I don't need a bag.", "It's eighteen.", "Yes, here's one."],
          correctAnswer: "Yes, here's one.",
          hint: "Ele precisa de uma nota de um dólar.",
          explanation: "**Here's one** = aqui está uma.",
          correction: "The best reply is **“Yes, here's one.”**",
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

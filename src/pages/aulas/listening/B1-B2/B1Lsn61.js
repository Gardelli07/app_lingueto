import createLessonScreen from "../../LessonScreen";

// Restaurants & complaints (B1-B2), aula 1 (The wrong order). Set 13 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Chloe pediu de verdade?",
          lines: [
            { who: "Waiter", speaker: 0, text: "Here's your steak, medium rare." },
            { who: "Chloe", speaker: 1, text: "Sorry, I actually ordered the salmon." },
            { who: "Waiter", speaker: 0, text: "Oh no, I'm so sorry. I'll fix that right away." },
            { who: "Chloe", speaker: 1, text: "Thanks." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn61S1.mp3"),
          options: ["The steak.", "The chicken.", "The salmon."],
          correctAnswer: "The salmon.",
          hint: "Ouça I actually ordered.",
          explanation: "Isso! Ela pediu **o salmão**.",
          correction: "A resposta é **The salmon.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "This isn't what I ordered.",
          transcript: "This isn't what I **ordered**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn61S2.mp3"),
          options: ["orders", "ordered", "border"],
          correctAnswer: "ordered",
          hint: "É o passado de order.",
          explanation: "**Ordered** = pedi.",
          correction: "You heard: “This isn't what I **ordered**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waiter",
          say: "Can I get you something while you wait?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn61S3.mp3"),
          options: ["Some bread would be great, thanks.", "I'm waiting.", "Something is good."],
          correctAnswer: "Some bread would be great, thanks.",
          hint: "Ele oferece algo enquanto você espera.",
          explanation: "Aceitar com um pedido simples é natural.",
          correction: "The best reply is **“Some bread would be great, thanks.”**",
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
            { who: "Chloe", speaker: 0, text: "Excuse me, we've been waiting for forty minutes." },
            { who: "Waiter", speaker: 1, text: "I'm terribly sorry. The kitchen is very busy tonight." },
            { who: "Chloe", speaker: 0, text: "Could you check on our order?" },
            { who: "Waiter", speaker: 1, text: "Right away." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn61S4.mp3"),
          options: [
            "They're paying the bill.",
            "They're booking a table.",
            "Their food is taking too long.",
          ],
          correctAnswer: "Their food is taking too long.",
          hint: "Forty minutes waiting.",
          explanation: "Isso! A **comida está demorando**.",
          correction: "A resposta é **Their food is taking too long.**",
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
          say: "The dessert is on the house.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn61S5.mp3"),
          options: [
            "The dessert is in the house.",
            "The dessert is on the house.",
            "The desert is on the house.",
          ],
          correctAnswer: "The dessert is on the house.",
          hint: "On the house = cortesia.",
          explanation: "**On the house** = por conta da casa.",
          correction: "You heard: **“The dessert is on the house.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to need a few more minutes.",
          real: "We're gonna need a few more minutes.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn61S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn61S6R.mp3"),
          options: [
            "We're going to need a few more minutes.",
            "We're going to need a few more menus.",
            "We need a few more minutes.",
          ],
          correctAnswer: "We're going to need a few more minutes.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“We're going to need a few more minutes.”**",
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

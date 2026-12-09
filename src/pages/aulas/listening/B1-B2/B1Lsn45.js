import createLessonScreen from "../../LessonScreen";

// Customer service (B1-B2), aula 5 (Review of the set). Set 9 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a empresa oferece como compensação?",
          lines: [
            { who: "Agent", speaker: 0, text: "To apologize, we'll give you a month of free service." },
            { who: "Fiona", speaker: 1, text: "Really? That's very kind." },
            { who: "Agent", speaker: 0, text: "It'll show up on your next bill." },
            { who: "Fiona", speaker: 1, text: "Thank you." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn45S1.mp3"),
          options: ["A month of free service.", "A new phone.", "A discount on the next order."],
          correctAnswer: "A month of free service.",
          hint: "Ouça we'll give you.",
          explanation: "Isso! **A month of free service**.",
          correction: "A resposta é **A month of free service.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Your ticket number is 5521.",
          transcript: "Your **ticket** number is 5521.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn45S2.mp3"),
          options: ["tick", "pocket", "ticket"],
          correctAnswer: "ticket",
          hint: "É o número do chamado.",
          explanation: "**Ticket number** = número do protocolo.",
          correction: "You heard: “Your **ticket** number is 5521.”",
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
          say: "Is there anything else I can help you with?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn45S3.mp3"),
          options: [
            "Yes, help me.",
            "No, you've solved everything. Thanks!",
            "Anything is something.",
          ],
          correctAnswer: "No, you've solved everything. Thanks!",
          hint: "Ele pergunta se há mais algo.",
          explanation: "Agradecer encerra bem.",
          correction: "The best reply is **“No, you've solved everything. Thanks!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I want to cancel my subscription.",
          real: "I wanna cancel my subscription.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn45S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn45S4R.mp3"),
          options: [
            "I want to cancel my subscription.",
            "I want to change my subscription.",
            "I wanted to cancel my subscription.",
          ],
          correctAnswer: "I want to cancel my subscription.",
          reductions: [["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I want to cancel my subscription.”**",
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
          say: "We apologize for any inconvenience.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn45S5.mp3"),
          options: [
            "We apologize for the inconvenience.",
            "We apologize for any convenience.",
            "We apologize for any inconvenience.",
          ],
          correctAnswer: "We apologize for any inconvenience.",
          hint: "Ouça any ou the.",
          explanation: "**Any inconvenience** = qualquer transtorno.",
          correction: "You heard: **“We apologize for any inconvenience.”**",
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
            { who: "Bot", speaker: 0, text: "Please say or type the reason for your call." },
            { who: "Fiona", speaker: 1, text: "Representative. REPRESENTATIVE!" },
            { who: "Bot", speaker: 0, text: "I didn't understand that." },
            { who: "Fiona", speaker: 1, text: "Of course you didn't." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn45S6.mp3"),
          options: [
            "Fiona is talking to her friend.",
            "Fiona is trying to talk to a human, not a robot.",
            "Fiona is leaving a message.",
          ],
          correctAnswer: "Fiona is trying to talk to a human, not a robot.",
          hint: "Bot e representative.",
          explanation: "Isso! Ela quer **falar com uma pessoa**, não com o robô.",
          correction: "A resposta é **Fiona is trying to talk to a human, not a robot.**",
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

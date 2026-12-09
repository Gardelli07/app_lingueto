import createLessonScreen from "../../LessonScreen";

// Restaurants & complaints (B1-B2), aula 4 (Changing a reservation). Set 13 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Chloe ligou?",
          lines: [
            { who: "Host", speaker: 0, text: "Bella Cucina, how can I help you?" },
            { who: "Chloe", speaker: 1, text: "Hi, I have a reservation for tonight at eight. Can I change it to tomorrow?" },
            { who: "Host", speaker: 0, text: "Let me check. Tomorrow at eight is available." },
            { who: "Chloe", speaker: 1, text: "Perfect." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn64S1.mp3"),
          options: [
            "To cancel her reservation.",
            "To order takeout.",
            "To change her reservation to tomorrow.",
          ],
          correctAnswer: "To change her reservation to tomorrow.",
          hint: "Ouça Can I change it.",
          explanation: "Isso! Mudar a reserva **para amanhã**.",
          correction: "A resposta é **To change her reservation to tomorrow.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Host",
          say: "How many people will be in your party?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn64S2.mp3"),
          options: ["It's a party.", "Six, but two are kids.", "I'm in."],
          correctAnswer: "Six, but two are kids.",
          hint: "Party aqui é o grupo.",
          explanation: "Responder com o número é o certo.",
          correction: "The best reply is **“Six, but two are kids.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Do you need a high chair?",
          transcript: "Do you need a **high** chair?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn64S3.mp3"),
          options: ["high", "hi", "hide"],
          correctAnswer: "high",
          hint: "É a cadeira de bebê.",
          explanation: "**High chair** = cadeirão de bebê.",
          correction: "You heard: “Do you need a **high** chair?”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Chloe pede?",
          lines: [
            { who: "Chloe", speaker: 0, text: "Could we have a table outside?" },
            { who: "Host", speaker: 1, text: "The patio is full tomorrow, but I can give you a window table." },
            { who: "Chloe", speaker: 0, text: "That works." },
            { who: "Host", speaker: 1, text: "Great, see you then." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn64S4.mp3"),
          options: [
            "A private room.",
            "A table near the kitchen.",
            "A table outside, but she gets a window table.",
          ],
          correctAnswer: "A table outside, but she gets a window table.",
          hint: "Ela pede uma coisa e recebe outra.",
          explanation: "Isso! Pediu fora, ficou **na janela**.",
          correction: "A resposta é **A table outside, but she gets a window table.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Host",
          say: "Can I have a phone number for the reservation?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn64S5.mp3"),
          options: ["My phone is new.", "Sure, it's 555-0193.", "I reserved a phone."],
          correctAnswer: "Sure, it's 555-0193.",
          hint: "Ele pede um telefone.",
          explanation: "Dar o número é o certo.",
          correction: "The best reply is **“Sure, it's 555-0193.”**",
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
          say: "We have a fifteen-minute grace period.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn64S6.mp3"),
          options: [
            "We have a fifteen-minute grace period.",
            "We have a fifty-minute grace period.",
            "We have a fifteen-minute great period.",
          ],
          correctAnswer: "We have a fifteen-minute grace period.",
          hint: "É a tolerância de atraso.",
          explanation: "**Grace period** = tolerância.",
          correction: "You heard: **“We have a fifteen-minute grace period.”**",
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

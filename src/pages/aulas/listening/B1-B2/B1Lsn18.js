import createLessonScreen from "../../LessonScreen";

// Bank & bills (B1-B2), aula 3 (Blocked card call). Set 4 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o cartão foi bloqueado?",
          lines: [
            { who: "Agent", speaker: 0, text: "Your card was blocked because of a suspicious purchase in London." },
            { who: "Sofia", speaker: 1, text: "London? I've never been to London!" },
            { who: "Agent", speaker: 0, text: "That's why we blocked it. We'll send you a new card." },
            { who: "Sofia", speaker: 1, text: "Thank you so much." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn18S1.mp3"),
          options: ["A suspicious purchase.", "She forgot to pay.", "The card expired."],
          correctAnswer: "A suspicious purchase.",
          hint: "Ouça a palavra antes de purchase.",
          explanation: "Isso! **Suspicious purchase** = compra suspeita.",
          correction: "A resposta é **A suspicious purchase.**",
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
          say: "For security, can you confirm your date of birth?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn18S2.mp3"),
          options: [
            "Yes, I was born.",
            "Security is important.",
            "Sure. It's March twelfth, 1995.",
          ],
          correctAnswer: "Sure. It's March twelfth, 1995.",
          hint: "Ele pede uma confirmação de identidade.",
          explanation: "Responder direto com a data é o certo.",
          correction: "The best reply is **“Sure. It's March twelfth, 1995.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We'll cancel this card and send you a new one.",
          transcript: "We'll **cancel** this card and send you a new one.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn18S3.mp3"),
          options: ["castle", "cancel", "camel"],
          correctAnswer: "cancel",
          hint: "Quer dizer cancelar.",
          explanation: "**Cancel** = cancelar.",
          correction: "You heard: “We'll **cancel** this card and send you a new one.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando chega o cartão novo?",
          lines: [
            { who: "Sofia", speaker: 0, text: "How long will the new card take?" },
            { who: "Agent", speaker: 1, text: "Three to five business days." },
            { who: "Sofia", speaker: 0, text: "Can you send it faster?" },
            { who: "Agent", speaker: 1, text: "Yes, express delivery takes one day, for ten dollars." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn18S4.mp3"),
          options: ["3 to 5 business days, or 1 day for $10.", "Only 1 day.", "Two weeks."],
          correctAnswer: "3 to 5 business days, or 1 day for $10.",
          hint: "Ouça as duas opções.",
          explanation: "Isso! Normal em **3 a 5 dias úteis**, ou expresso por 10 dólares.",
          correction: "A resposta é **3 to 5 business days, or 1 day for $10.**",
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
          say: "Is there anything else I can help you with today?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn18S5.mp3"),
          options: [
            "Yes, today is Tuesday.",
            "Help is good.",
            "No, that's all. Thanks for your help.",
          ],
          correctAnswer: "No, that's all. Thanks for your help.",
          hint: "Ele encerra o atendimento.",
          explanation: "**That's all. Thanks** encerra bem.",
          correction: "The best reply is **“No, that's all. Thanks for your help.”**",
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
          say: "Please don't share your PIN with anyone.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn18S6.mp3"),
          options: [
            "Please don't share your pen with anyone.",
            "Please don't share your PIN with anyone.",
            "Please don't change your PIN with anyone.",
          ],
          correctAnswer: "Please don't share your PIN with anyone.",
          hint: "PIN é a senha do cartão.",
          explanation: "**PIN** = senha numérica.",
          correction: "You heard: **“Please don't share your PIN with anyone.”**",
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

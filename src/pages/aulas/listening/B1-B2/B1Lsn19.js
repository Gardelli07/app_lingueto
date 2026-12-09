import createLessonScreen from "../../LessonScreen";

// Bank & bills (B1-B2), aula 4 (A wrong charge). Set 4 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Por que a Sofia está ligando?",
          lines: [
            { who: "Sofia", speaker: 0, text: "Hi, I was charged twice for the same order." },
            { who: "Agent", speaker: 1, text: "I'm sorry about that. What's the order number?" },
            { who: "Sofia", speaker: 0, text: "It's 4471. Both charges were fifty-nine ninety-nine." },
            { who: "Agent", speaker: 1, text: "I see it. I'll refund one of them right away." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn19S1.mp3"),
          options: [
            "She wants to cancel an order.",
            "Her order didn't arrive.",
            "She was charged twice.",
          ],
          correctAnswer: "She was charged twice.",
          hint: "Ouça charged twice.",
          explanation: "Isso! Ela foi **cobrada duas vezes**.",
          correction: "A resposta é **She was charged twice.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual era o valor de cada cobrança?",
          lines: [
            { who: "Sofia", speaker: 0, text: "Hi, I was charged twice for the same order." },
            { who: "Agent", speaker: 1, text: "I'm sorry about that. What's the order number?" },
            { who: "Sofia", speaker: 0, text: "It's 4471. Both charges were fifty-nine ninety-nine." },
            { who: "Agent", speaker: 1, text: "I see it. I'll refund one of them right away." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn19S2.mp3"),
          options: ["$44.71.", "$59.99.", "$99.59."],
          correctAnswer: "$59.99.",
          hint: "Ouça o valor depois de charges were.",
          explanation: "Isso! **Fifty-nine ninety-nine** = 59,99.",
          correction: "A resposta é **$59.99.**",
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
          say: "The refund will take three to five days.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn19S3.mp3"),
          options: [
            "OK. Will I get an email confirmation?",
            "Three to five refunds?",
            "I don't want a refund.",
          ],
          correctAnswer: "OK. Will I get an email confirmation?",
          hint: "Ele informa o prazo.",
          explanation: "Pedir confirmação por e-mail é prudente.",
          correction: "The best reply is **“OK. Will I get an email confirmation?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'll refund one of them right away.",
          transcript: "I'll **refund** one of them right away.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn19S4.mp3"),
          options: ["refuse", "fund", "refund"],
          correctAnswer: "refund",
          hint: "É o reembolso.",
          explanation: "**Refund** = reembolsar.",
          correction: "You heard: “I'll **refund** one of them right away.”",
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
          say: "I'm looking at my statement now.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn19S5.mp3"),
          options: [
            "I'm looking at my statue now.",
            "I'm looking at my statement now.",
            "I'm looking at my statement later.",
          ],
          correctAnswer: "I'm looking at my statement now.",
          hint: "Statement = extrato.",
          explanation: "**Statement** = extrato bancário.",
          correction: "You heard: **“I'm looking at my statement now.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Can you tell me what happened?",
          real: "Can ya tell me what happened?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn19S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn19S6R.mp3"),
          options: [
            "Can you tell me what happened?",
            "Can you tell me what's happening?",
            "Could you tell me what happened?",
          ],
          correctAnswer: "Can you tell me what happened?",
          reductions: [["you", "ya"]],
          hint: "You vira ya.",
          explanation: "Muito bem!",
          correction: "You heard: **“Can you tell me what happened?”**",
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

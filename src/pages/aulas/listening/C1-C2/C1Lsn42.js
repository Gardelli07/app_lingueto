import createLessonScreen from "../../LessonScreen";

// Legal & contracts (C1-C2), aula 2 (The small print). Set 9 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que é a conversa?",
          lines: [
            { who: "Agent", speaker: 0, text: "The gym membership is twenty dollars a month." },
            { who: "Marcus", speaker: 1, text: "And the cancellation policy?" },
            { who: "Agent", speaker: 0, text: "There's a twelve-month minimum, and canceling early costs two hundred." },
            { who: "Marcus", speaker: 1, text: "That wasn't in the ad." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn42S1.mp3"),
          options: [
            "Hidden conditions in a contract.",
            "A gym workout plan.",
            "A job offer.",
            "A lawsuit.",
          ],
          correctAnswer: "Hidden conditions in a contract.",
          hint: "Minimum e canceling early.",
          explanation: "Isso! **Condições escondidas**.",
          correction: "A resposta é **Hidden conditions in a contract.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto custa cancelar antes do prazo?",
          lines: [
            { who: "Agent", speaker: 0, text: "The gym membership is twenty dollars a month." },
            { who: "Marcus", speaker: 1, text: "And the cancellation policy?" },
            { who: "Agent", speaker: 0, text: "There's a twelve-month minimum, and canceling early costs two hundred." },
            { who: "Marcus", speaker: 1, text: "That wasn't in the ad." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn42S2.mp3"),
          options: ["$20.", "$200.", "$120.", "$12."],
          correctAnswer: "$200.",
          hint: "Canceling early costs.",
          explanation: "Isso! **200 dólares**.",
          correction: "A resposta é **$200.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a reclamação do Marcus?",
          lines: [
            { who: "Agent", speaker: 0, text: "The gym membership is twenty dollars a month." },
            { who: "Marcus", speaker: 1, text: "And the cancellation policy?" },
            { who: "Agent", speaker: 0, text: "There's a twelve-month minimum, and canceling early costs two hundred." },
            { who: "Marcus", speaker: 1, text: "That wasn't in the ad." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn42S3.mp3"),
          options: [
            "The ad didn't mention it.",
            "The price is too high.",
            "The gym is too far.",
            "The agent is rude.",
          ],
          correctAnswer: "The ad didn't mention it.",
          hint: "That wasn't in the ad.",
          explanation: "Isso! **O anúncio não mencionava isso**.",
          correction: "A resposta é **The ad didn't mention it.**",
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
          say: "It's all in the terms and conditions.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn42S4.mp3"),
          options: [
            "Terms are conditions.",
            "Yes, I read everything.",
            "All?",
            "Which nobody reads. Can you waive the minimum?",
          ],
          correctAnswer: "Which nobody reads. Can you waive the minimum?",
          hint: "Ela se defende com os termos.",
          explanation: "Ironia leve + pedido de exceção.",
          correction: "The best reply is **“Which nobody reads. Can you waive the minimum?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can you waive the fee?",
          transcript: "Can you **waive** the fee?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn42S5.mp3"),
          options: ["wave", "weave", "waive"],
          correctAnswer: "waive",
          hint: "Waive = dispensar.",
          explanation: "**Waive the fee** = isentar a taxa.",
          correction: "You heard: “Can you **waive** the fee?”",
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
          say: "Terms are subject to change without notice.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn42S6.mp3"),
          options: [
            "Terms are subject to change with notice.",
            "Terms are subject to change without notice.",
            "Terms are subject to charge without notice.",
            "Terms were subject to change without notice.",
          ],
          correctAnswer: "Terms are subject to change without notice.",
          hint: "Ouça with ou without.",
          explanation: "**Without notice** = sem aviso prévio.",
          correction: "You heard: **“Terms are subject to change without notice.”**",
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

import createLessonScreen from "../../LessonScreen";

// Customer escalations (C1-C2), aula 3 (The refund policy). Set 12 do roteiro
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
            { who: "Agent", speaker: 0, text: "Refunds are available within thirty days with a receipt." },
            { who: "Customer", speaker: 1, text: "I bought it thirty-five days ago." },
            { who: "Agent", speaker: 0, text: "In that case, I can offer store credit." },
            { who: "Customer", speaker: 1, text: "Store credit's fine." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn58S1.mp3"),
          options: [
            "A new purchase.",
            "A job interview.",
            "A refund outside the deadline.",
            "A delivery date.",
          ],
          correctAnswer: "A refund outside the deadline.",
          hint: "Thirty days e thirty-five.",
          explanation: "Isso! **Reembolso fora do prazo**.",
          correction: "A resposta é **A refund outside the deadline.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Há quantos dias foi a compra?",
          lines: [
            { who: "Agent", speaker: 0, text: "Refunds are available within thirty days with a receipt." },
            { who: "Customer", speaker: 1, text: "I bought it thirty-five days ago." },
            { who: "Agent", speaker: 0, text: "In that case, I can offer store credit." },
            { who: "Customer", speaker: 1, text: "Store credit's fine." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn58S2.mp3"),
          options: ["30 days.", "35 days.", "13 days.", "53 days."],
          correctAnswer: "35 days.",
          hint: "Ouça I bought it.",
          explanation: "Isso! **35 dias**.",
          correction: "A resposta é **35 days.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o cliente recebe?",
          lines: [
            { who: "Agent", speaker: 0, text: "Refunds are available within thirty days with a receipt." },
            { who: "Customer", speaker: 1, text: "I bought it thirty-five days ago." },
            { who: "Agent", speaker: 0, text: "In that case, I can offer store credit." },
            { who: "Customer", speaker: 1, text: "Store credit's fine." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn58S3.mp3"),
          options: ["Store credit.", "A full refund.", "Nothing.", "A new product."],
          correctAnswer: "Store credit.",
          hint: "Ouça I can offer.",
          explanation: "Isso! **Crédito na loja**.",
          correction: "A resposta é **Store credit.**",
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
          say: "I'm afraid that's company policy.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn58S4.mp3"),
          options: [
            "Policy is afraid.",
            "I'm afraid too.",
            "Company?",
            "I understand. Is there anyone who can make an exception?",
          ],
          correctAnswer: "I understand. Is there anyone who can make an exception?",
          hint: "A política não ajuda.",
          explanation: "Pedir uma exceção com educação é válido.",
          correction: "The best reply is **“I understand. Is there anyone who can make an exception?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Do you have the original receipt?",
          transcript: "Do you have the **original** receipt?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn58S5.mp3"),
          options: ["origin", "oriental", "original"],
          correctAnswer: "original",
          hint: "Original = original.",
          explanation: "**Original receipt** = nota original.",
          correction: "You heard: “Do you have the **original** receipt?”",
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
          say: "We can make a one-time exception.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn58S6.mp3"),
          options: [
            "We can't make a one-time exception.",
            "We can make a one-time exception.",
            "We can make a one-time reception.",
            "We could make a one-time exception.",
          ],
          correctAnswer: "We can make a one-time exception.",
          hint: "Ouça can e exception.",
          explanation: "**One-time exception** = exceção única.",
          correction: "You heard: **“We can make a one-time exception.”**",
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

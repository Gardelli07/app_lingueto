import createLessonScreen from "../../LessonScreen";

// Moving abroad (B1-B2), aula 3 (The visa appointment). Set 15 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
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
            { who: "Officer", speaker: 0, text: "Your work permit expires in March. You need to apply for renewal at least thirty days before." },
            { who: "Bruna", speaker: 1, text: "What documents do I need?" },
            { who: "Officer", speaker: 0, text: "Your passport, a letter from your employer, and two photos." },
            { who: "Bruna", speaker: 1, text: "OK, thank you." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn73S1.mp3"),
          options: [
            "Buying a plane ticket.",
            "Opening a bank account.",
            "Renewing a work permit.",
          ],
          correctAnswer: "Renewing a work permit.",
          hint: "Ouça work permit e renewal.",
          explanation: "Isso! **Renovação da permissão de trabalho**.",
          correction: "A resposta é **Renewing a work permit.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando a permissão expira?",
          lines: [
            { who: "Officer", speaker: 0, text: "Your work permit expires in March. You need to apply for renewal at least thirty days before." },
            { who: "Bruna", speaker: 1, text: "What documents do I need?" },
            { who: "Officer", speaker: 0, text: "Your passport, a letter from your employer, and two photos." },
            { who: "Bruna", speaker: 1, text: "OK, thank you." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn73S2.mp3"),
          options: ["In May.", "In March.", "In thirty days."],
          correctAnswer: "In March.",
          hint: "Ouça expires in.",
          explanation: "Isso! **In March**.",
          correction: "A resposta é **In March.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantas fotos ela precisa?",
          lines: [
            { who: "Officer", speaker: 0, text: "Your work permit expires in March. You need to apply for renewal at least thirty days before." },
            { who: "Bruna", speaker: 1, text: "What documents do I need?" },
            { who: "Officer", speaker: 0, text: "Your passport, a letter from your employer, and two photos." },
            { who: "Bruna", speaker: 1, text: "OK, thank you." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn73S3.mp3"),
          options: ["Two.", "Three.", "Thirty."],
          correctAnswer: "Two.",
          hint: "Ouça a lista de documentos.",
          explanation: "Isso! **Two photos**.",
          correction: "A resposta é **Two.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Officer",
          say: "Do you have any other questions?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn73S4.mp3"),
          options: [
            "Questions are other.",
            "I'm processed.",
            "Can I travel while it's being processed?",
          ],
          correctAnswer: "Can I travel while it's being processed?",
          hint: "Ele abre para perguntas.",
          explanation: "Fazer uma pergunta prática é inteligente.",
          correction: "The best reply is **“Can I travel while it's being processed?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You need a letter from your employer.",
          transcript: "You need a letter from your **employer**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn73S5.mp3"),
          options: ["employee", "employer", "employ"],
          correctAnswer: "employer",
          hint: "É o empregador.",
          explanation: "**Employer** = empregador.",
          correction: "You heard: “You need a letter from your **employer**.”",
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
          say: "Please take a number and wait.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn73S6.mp3"),
          options: [
            "Please take a number and wait.",
            "Please take a number and write.",
            "Please take a seat and wait.",
          ],
          correctAnswer: "Please take a number and wait.",
          hint: "Ouça o substantivo e o último verbo.",
          explanation: "**Take a number** = pegue uma senha.",
          correction: "You heard: **“Please take a number and wait.”**",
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

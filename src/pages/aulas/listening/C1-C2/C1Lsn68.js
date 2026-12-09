import createLessonScreen from "../../LessonScreen";

// Tech & startups (C1-C2), aula 3 (The investor call). Set 14 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que é a ligação?",
          lines: [
            { who: "Investor", speaker: 0, text: "Walk me through the last quarter." },
            { who: "CEO", speaker: 1, text: "Revenue doubled, but we burned more cash than planned on hiring." },
            { who: "Investor", speaker: 0, text: "How many months of runway left?" },
            { who: "CEO", speaker: 1, text: "About fourteen." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn68S1.mp3"),
          options: [
            "A job interview.",
            "A customer complaint.",
            "A quarterly update to an investor.",
            "A product demo.",
          ],
          correctAnswer: "A quarterly update to an investor.",
          hint: "Last quarter e runway.",
          explanation: "Isso! **Atualização trimestral para o investidor**.",
          correction: "A resposta é **A quarterly update to an investor.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que aconteceu com a receita?",
          lines: [
            { who: "Investor", speaker: 0, text: "Walk me through the last quarter." },
            { who: "CEO", speaker: 1, text: "Revenue doubled, but we burned more cash than planned on hiring." },
            { who: "Investor", speaker: 0, text: "How many months of runway left?" },
            { who: "CEO", speaker: 1, text: "About fourteen." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn68S2.mp3"),
          options: ["It dropped.", "It stayed the same.", "It tripled.", "It doubled."],
          correctAnswer: "It doubled.",
          hint: "Revenue...",
          explanation: "Isso! **Dobrou**.",
          correction: "A resposta é **It doubled.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que gastaram mais que o planejado?",
          lines: [
            { who: "Investor", speaker: 0, text: "Walk me through the last quarter." },
            { who: "CEO", speaker: 1, text: "Revenue doubled, but we burned more cash than planned on hiring." },
            { who: "Investor", speaker: 0, text: "How many months of runway left?" },
            { who: "CEO", speaker: 1, text: "About fourteen." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn68S3.mp3"),
          options: ["Marketing.", "Office rent.", "Hiring.", "Legal fees."],
          correctAnswer: "Hiring.",
          hint: "On hiring.",
          explanation: "Isso! **Contratações**.",
          correction: "A resposta é **Hiring.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Investor",
          say: "Are you planning to raise again soon?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn68S4.mp3"),
          options: [
            "Raise is up.",
            "Probably in about nine months, once we hit profitability targets.",
            "Soon is now.",
            "I raised my hand.",
          ],
          correctAnswer: "Probably in about nine months, once we hit profitability targets.",
          hint: "Ele pergunta sobre a próxima rodada.",
          explanation: "Uma resposta com prazo e condição é sólida.",
          correction: "The best reply is **“Probably in about nine months, once we hit profitability targets.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Walk me through the numbers.",
          transcript: "**Walk** me through the numbers.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn68S5.mp3"),
          options: ["Work", "Walk", "Wake"],
          correctAnswer: "Walk",
          hint: "Walk through = explicar passo a passo.",
          explanation: "**Walk me through** = me explica passo a passo.",
          correction: "You heard: “**Walk** me through the numbers.”",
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
          say: "We're on track to break even by Q4.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn68S6.mp3"),
          options: [
            "We're on track to break even by Q4.",
            "We're on track to break even by Q2.",
            "We're off track to break even by Q4.",
            "We're on track to break down by Q4.",
          ],
          correctAnswer: "We're on track to break even by Q4.",
          hint: "Break even = empatar.",
          explanation: "**Break even** = atingir o ponto de equilíbrio.",
          correction: "You heard: **“We're on track to break even by Q4.”**",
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

import createLessonScreen from "../../LessonScreen";

// Moving abroad (B1-B2), aula 2 (Setting up the internet). Set 15 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando o técnico vai instalar a internet?",
          lines: [
            { who: "Agent", speaker: 0, text: "The earliest installation date is next Wednesday." },
            { who: "Bruna", speaker: 1, text: "Nothing sooner? I work from home." },
            { who: "Agent", speaker: 0, text: "Let me check... Saturday morning just opened up." },
            { who: "Bruna", speaker: 1, text: "I'll take it!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn72S1.mp3"),
          options: ["Saturday morning.", "Next Wednesday.", "Today."],
          correctAnswer: "Saturday morning.",
          hint: "O horário mudou no fim.",
          explanation: "Isso! **Saturday morning**.",
          correction: "A resposta é **Saturday morning.**",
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
          say: "Which plan would you like?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn72S2.mp3"),
          options: [
            "A plan is good.",
            "I'd like a plane.",
            "The basic one, but with faster upload.",
          ],
          correctAnswer: "The basic one, but with faster upload.",
          hint: "Ele pergunta o plano.",
          explanation: "Escolher com um detalhe é ótimo.",
          correction: "The best reply is **“The basic one, but with faster upload.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The router will arrive by mail.",
          transcript: "The **router** will arrive by mail.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn72S3.mp3"),
          options: ["rooter", "router", "rotor"],
          correctAnswer: "router",
          hint: "É o aparelho de internet.",
          explanation: "**Router** = roteador.",
          correction: "You heard: “The **router** will arrive by mail.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto custa por mês?",
          lines: [
            { who: "Bruna", speaker: 0, text: "How much per month?" },
            { who: "Agent", speaker: 1, text: "Fifty-five for the first year, then seventy." },
            { who: "Bruna", speaker: 0, text: "And is there a contract?" },
            { who: "Agent", speaker: 1, text: "Twelve months." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn72S4.mp3"),
          options: ["$55 for the first year.", "$70 from the start.", "$12 a month."],
          correctAnswer: "$55 for the first year.",
          hint: "Ouça o preço inicial.",
          explanation: "Isso! **Fifty-five no primeiro ano**.",
          correction: "A resposta é **$55 for the first year.**",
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
          say: "Do you have a Canadian credit history?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn72S5.mp3"),
          options: [
            "History is old.",
            "I'm Canadian credit.",
            "No, I just arrived. Is that a problem?",
          ],
          correctAnswer: "No, I just arrived. Is that a problem?",
          hint: "Ele pergunta sobre histórico de crédito.",
          explanation: "Explicar e perguntar é sensato.",
          correction: "The best reply is **“No, I just arrived. Is that a problem?”**",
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
          say: "There's a one-time setup fee.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn72S6.mp3"),
          options: [
            "There's a one-time setup free.",
            "There's a one-time setup fee.",
            "There's a monthly setup fee.",
          ],
          correctAnswer: "There's a one-time setup fee.",
          hint: "One-time = única vez.",
          explanation: "**One-time setup fee** = taxa única de instalação.",
          correction: "You heard: **“There's a one-time setup fee.”**",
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

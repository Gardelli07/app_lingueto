import createLessonScreen from "../../LessonScreen";

// Presenting & pitching (C1-C2), aula 2 (Q&A after the pitch). Set 8 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Em que parte da apresentação estamos?",
          lines: [
            { who: "Investor", speaker: 0, text: "Thanks for the pitch. A couple of questions. What's your customer acquisition cost?" },
            { who: "Founder", speaker: 1, text: "About four dollars per user." },
            { who: "Investor", speaker: 0, text: "And how long do they stay?" },
            { who: "Founder", speaker: 1, text: "Eight months on average." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn37S1.mp3"),
          options: [
            "The opening.",
            "Questions after the pitch.",
            "A coffee break.",
            "The founder's introduction.",
          ],
          correctAnswer: "Questions after the pitch.",
          hint: "Thanks for the pitch. A couple of questions.",
          explanation: "Isso! **Perguntas depois do pitch**.",
          correction: "A resposta é **Questions after the pitch.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto custa adquirir um cliente?",
          lines: [
            { who: "Investor", speaker: 0, text: "Thanks for the pitch. A couple of questions. What's your customer acquisition cost?" },
            { who: "Founder", speaker: 1, text: "About four dollars per user." },
            { who: "Investor", speaker: 0, text: "And how long do they stay?" },
            { who: "Founder", speaker: 1, text: "Eight months on average." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn37S2.mp3"),
          options: [
            "About $8 per user.",
            "About $40 per user.",
            "About $4 per user.",
            "About $4 per month.",
          ],
          correctAnswer: "About $4 per user.",
          hint: "Ouça acquisition cost.",
          explanation: "Isso! **Cerca de 4 dólares**.",
          correction: "A resposta é **About $4 per user.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto tempo os usuários ficam?",
          lines: [
            { who: "Investor", speaker: 0, text: "Thanks for the pitch. A couple of questions. What's your customer acquisition cost?" },
            { who: "Founder", speaker: 1, text: "About four dollars per user." },
            { who: "Investor", speaker: 0, text: "And how long do they stay?" },
            { who: "Founder", speaker: 1, text: "Eight months on average." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn37S3.mp3"),
          options: ["Four months.", "Eight months on average.", "A year.", "Eight weeks."],
          correctAnswer: "Eight months on average.",
          hint: "Ouça stay for.",
          explanation: "Isso! **Oito meses em média**.",
          correction: "A resposta é **Eight months on average.**",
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
          say: "What keeps you up at night?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn37S4.mp3"),
          options: [
            "Honestly, scaling the team fast enough.",
            "My neighbor's dog.",
            "Nothing, I sleep well.",
            "Night is late.",
          ],
          correctAnswer: "Honestly, scaling the team fast enough.",
          hint: "Pergunta sobre a maior preocupação.",
          explanation: "Uma resposta honesta e estratégica impressiona.",
          correction: "The best reply is **“Honestly, scaling the team fast enough.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That's a healthy number.",
          transcript: "That's a **healthy** number.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn37S5.mp3"),
          options: ["wealthy", "healthy", "health"],
          correctAnswer: "healthy",
          hint: "Healthy aqui = saudável, bom.",
          explanation: "**Healthy** = saudável (bom sinal).",
          correction: "You heard: “That's a **healthy** number.”",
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
          say: "That's a great question, actually.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn37S6.mp3"),
          options: [
            "That's a great question, really.",
            "That's a grey question, actually.",
            "That's a great question, actually.",
            "That was a great question, actually.",
          ],
          correctAnswer: "That's a great question, actually.",
          hint: "Frase clássica para ganhar tempo.",
          explanation: "**Great question** = ótima pergunta.",
          correction: "You heard: **“That's a great question, actually.”**",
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

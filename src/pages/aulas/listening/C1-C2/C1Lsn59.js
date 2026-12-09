import createLessonScreen from "../../LessonScreen";

// Customer escalations (C1-C2), aula 4 (The complaint that went viral). Set 12 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a reclamação viralizou?",
          lines: [
            { who: "PR", speaker: 0, text: "The customer's video has three million views." },
            { who: "CEO", speaker: 1, text: "Because our agent hung up on her?" },
            { who: "PR", speaker: 0, text: "Twice. On camera." },
            { who: "CEO", speaker: 1, text: "We need to apologize publicly. Today." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn59S1.mp3"),
          options: [
            "The product exploded.",
            "She was overcharged.",
            "An agent hung up on her twice, on camera.",
            "The CEO insulted her.",
          ],
          correctAnswer: "An agent hung up on her twice, on camera.",
          hint: "Hung up... twice. On camera.",
          explanation: "Isso! O atendente **desligou na cara dela duas vezes**.",
          correction: "A resposta é **An agent hung up on her twice, on camera.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We need to get ahead of this.",
          transcript: "We need to get **ahead** of this.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn59S2.mp3"),
          options: ["ahead", "ahold", "instead"],
          correctAnswer: "ahead",
          hint: "Get ahead of = se antecipar.",
          explanation: "**Get ahead of this** = se antecipar à crise.",
          correction: "You heard: “We need to get **ahead** of this.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "CEO",
          say: "What do you recommend?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn59S3.mp3"),
          options: [
            "A personal apology, a refund, and a clear policy change.",
            "Recommend is a verb.",
            "Nothing.",
            "Hide.",
          ],
          correctAnswer: "A personal apology, a refund, and a clear policy change.",
          hint: "Ele pede uma estratégia.",
          explanation: "Uma resposta completa e concreta é a ideal.",
          correction: "The best reply is **“A personal apology, a refund, and a clear policy change.”**",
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
          question: "Qual é o clima na sala?",
          lines: [
            { who: "CEO", speaker: 0, text: "How did nobody flag this sooner?" },
            { who: "PR", speaker: 1, text: "It blew up overnight." },
            { who: "CEO", speaker: 0, text: "OK. Let's focus on fixing it." },
            { who: "PR", speaker: 1, text: "I'll draft the statement now." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn59S4.mp3"),
          options: [
            "Relaxed and happy.",
            "Celebratory.",
            "Tense, but focused on solving it.",
            "Bored.",
          ],
          correctAnswer: "Tense, but focused on solving it.",
          hint: "Frustrated, nervously e let's focus.",
          explanation: "Isso! **Tenso, mas focado em resolver**.",
          correction: "A resposta é **Tense, but focused on solving it.**",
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
          say: "The statement goes out at noon.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn59S5.mp3"),
          options: [
            "The statement went out at noon.",
            "The statement goes out at noon.",
            "The statement goes out at night.",
            "The settlement goes out at noon.",
          ],
          correctAnswer: "The statement goes out at noon.",
          hint: "Ouça o tempo verbal e o horário.",
          explanation: "**Statement** = comunicado.",
          correction: "You heard: **“The statement goes out at noon.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to own this mistake.",
          real: "We're gonna own this mistake.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn59S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn59S6R.mp3"),
          options: [
            "We're going to own this mistake.",
            "We're going to own this mistake today.",
            "We own this mistake.",
            "We're going to hide this mistake.",
          ],
          correctAnswer: "We're going to own this mistake.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "**Own a mistake** = assumir o erro.",
          correction: "You heard: **“We're going to own this mistake.”**",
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

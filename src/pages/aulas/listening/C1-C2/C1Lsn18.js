import createLessonScreen from "../../LessonScreen";

// News & radio (C1-C2), aula 3 (A radio call-in show). Set 4 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a reclamação da ouvinte?",
          lines: [
            { who: "Host", speaker: 0, text: "Line three, you're on the air." },
            { who: "Caller", speaker: 1, text: "Hi, I want to talk about the bus cuts. My route was canceled and now my commute is two hours." },
            { who: "Host", speaker: 0, text: "Two hours each way?" },
            { who: "Caller", speaker: 1, text: "Each way." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn18S1.mp3"),
          options: [
            "Buses are too expensive.",
            "Her bus route was canceled.",
            "Drivers are rude.",
            "Buses are always late.",
          ],
          correctAnswer: "Her bus route was canceled.",
          hint: "Ouça my route was canceled.",
          explanation: "Isso! **A linha dela foi cancelada**.",
          correction: "A resposta é **Her bus route was canceled.**",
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
          say: "What would you say to the mayor if she's listening?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn18S2.mp3"),
          options: [
            "Hi, mayor!",
            "Talk to the people who actually ride the bus.",
            "I'm listening too.",
            "She would say.",
          ],
          correctAnswer: "Talk to the people who actually ride the bus.",
          hint: "É uma chance de mandar um recado.",
          explanation: "Um recado direto e com conteúdo é forte.",
          correction: "The best reply is **“Talk to the people who actually ride the bus.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You're on the air.",
          transcript: "You're on the **air**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn18S3.mp3"),
          options: ["hair", "air", "ear"],
          correctAnswer: "air",
          hint: "On the air = ao vivo.",
          explanation: "**On the air** = no ar.",
          correction: "You heard: “You're on the **air**.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o segundo ouvinte pensa?",
          lines: [
            { who: "Host", speaker: 0, text: "Let's take another call. Go ahead." },
            { who: "Caller", speaker: 1, text: "Look, I get it, but the city's broke. Something had to give." },
            { who: "Host", speaker: 0, text: "So you support the cuts?" },
            { who: "Caller", speaker: 1, text: "Reluctantly, yes." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn18S4.mp3"),
          options: [
            "He strongly opposes them.",
            "He doesn't care.",
            "He works for the city.",
            "He reluctantly supports the cuts.",
          ],
          correctAnswer: "He reluctantly supports the cuts.",
          hint: "Reluctantly, yes.",
          explanation: "Isso! Ele apoia **com relutância**.",
          correction: "A resposta é **He reluctantly supports the cuts.**",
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
          say: "We're running out of time. Quick final thought?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn18S5.mp3"),
          options: [
            "Time is running.",
            "I'm thinking.",
            "Just that we need a long-term plan.",
            "Final is last.",
          ],
          correctAnswer: "Just that we need a long-term plan.",
          hint: "Ele pede uma conclusão rápida.",
          explanation: "Conclusão curta e objetiva.",
          correction: "The best reply is **“Just that we need a long-term plan.”**",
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
          say: "Something had to give.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn18S6.mp3"),
          options: [
            "Something had to give.",
            "Something had to go.",
            "Someone had to give.",
            "Something has to give.",
          ],
          correctAnswer: "Something had to give.",
          hint: "Expressão: algo precisava ser sacrificado.",
          explanation: "**Something had to give** = algo tinha que ceder.",
          correction: "You heard: **“Something had to give.”**",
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

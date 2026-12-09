import createLessonScreen from "../../LessonScreen";

// Customer service (B1-B2), aula 1 (On hold). Set 9 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto tempo a Fiona está esperando?",
          lines: [
            { who: "Agent", speaker: 0, text: "Thank you for holding. How can I help you?" },
            { who: "Fiona", speaker: 1, text: "Finally! I've been on hold for forty minutes." },
            { who: "Agent", speaker: 0, text: "I'm very sorry about the wait." },
            { who: "Fiona", speaker: 1, text: "It's fine. My internet keeps disconnecting." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn41S1.mp3"),
          options: ["Fourteen minutes.", "Forty minutes.", "Four minutes."],
          correctAnswer: "Forty minutes.",
          hint: "Ouça depois de on hold for.",
          explanation: "Isso! **Forty minutes**.",
          correction: "A resposta é **Forty minutes.**",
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
          say: "Have you tried restarting your router?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn41S2.mp3"),
          options: [
            "Yes, twice. It didn't help.",
            "No, I'm a router.",
            "I'm restarting my day.",
          ],
          correctAnswer: "Yes, twice. It didn't help.",
          hint: "Ele sugere a solução padrão.",
          explanation: "Dizer que já tentou e não funcionou ajuda o atendente.",
          correction: "The best reply is **“Yes, twice. It didn't help.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Your call may be recorded for quality purposes.",
          transcript: "Your call may be **recorded** for quality purposes.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn41S3.mp3"),
          options: ["reported", "recording", "recorded"],
          correctAnswer: "recorded",
          hint: "Quer dizer gravada.",
          explanation: "**Recorded** = gravada.",
          correction: "You heard: “Your call may be **recorded** for quality purposes.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o atendente vai fazer?",
          lines: [
            { who: "Agent", speaker: 0, text: "I'll send a technician to your home." },
            { who: "Fiona", speaker: 1, text: "When?" },
            { who: "Agent", speaker: 0, text: "Tomorrow between one and five." },
            { who: "Fiona", speaker: 1, text: "That's a long window, but OK." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn41S4.mp3"),
          options: [
            "Send a new router by mail.",
            "Send a technician tomorrow.",
            "Call back next week.",
          ],
          correctAnswer: "Send a technician tomorrow.",
          hint: "Ouça I'll send.",
          explanation: "Isso! Mandar um **técnico amanhã**.",
          correction: "A resposta é **Send a technician tomorrow.**",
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
          say: "Can I put you on hold for a moment?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn41S5.mp3"),
          options: [
            "Sure, but please don't forget me!",
            "No, I'm holding a phone.",
            "A moment is short.",
          ],
          correctAnswer: "Sure, but please don't forget me!",
          hint: "Ele pede para você aguardar.",
          explanation: "Aceitar com bom humor é natural.",
          correction: "The best reply is **“Sure, but please don't forget me!”**",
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
          say: "I'm transferring you to the right department.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn41S6.mp3"),
          options: [
            "I'm transferring you to the right apartment.",
            "I'm transferring you to the next department.",
            "I'm transferring you to the right department.",
          ],
          correctAnswer: "I'm transferring you to the right department.",
          hint: "Ouça a última palavra.",
          explanation: "**Department** = departamento.",
          correction: "You heard: **“I'm transferring you to the right department.”**",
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

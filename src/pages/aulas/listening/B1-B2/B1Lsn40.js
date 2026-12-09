import createLessonScreen from "../../LessonScreen";

// Team meeting (B1-B2), aula 5 (Review of the set). Set 8 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a reunião foi adiada?",
          lines: [
            { who: "Kim", speaker: 0, text: "Is the meeting still at two?" },
            { who: "Raj", speaker: 1, text: "No, it was pushed to four. The client is running late." },
            { who: "Kim", speaker: 0, text: "OK, that gives us more time." },
            { who: "Raj", speaker: 1, text: "Exactly." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn40S1.mp3"),
          options: ["The manager is sick.", "The room is busy.", "The client is running late."],
          correctAnswer: "The client is running late.",
          hint: "Ouça depois de pushed to four.",
          explanation: "Isso! **The client is running late**.",
          correction: "A resposta é **The client is running late.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's wrap up the meeting.",
          transcript: "Let's **wrap** up the meeting.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn40S2.mp3"),
          options: ["rap", "wrap", "rip"],
          correctAnswer: "wrap",
          hint: "Wrap up = encerrar.",
          explanation: "**Wrap up** = encerrar.",
          correction: "You heard: “Let's **wrap** up the meeting.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Manager",
          say: "Any other business?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn40S3.mp3"),
          options: [
            "Just a reminder: the office is closed Monday.",
            "Business is good.",
            "Yes, I'm busy.",
          ],
          correctAnswer: "Just a reminder: the office is closed Monday.",
          hint: "É a pergunta final de uma reunião.",
          explanation: "Dar um recado é a resposta típica.",
          correction: "The best reply is **“Just a reminder: the office is closed Monday.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'll get back to you on that.",
          real: "I'll get back to ya on that.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn40S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn40S4R.mp3"),
          options: [
            "I'll get back to it later.",
            "I'll call you back on that.",
            "I'll get back to you on that.",
          ],
          correctAnswer: "I'll get back to you on that.",
          reductions: [["to you", "to ya"]],
          hint: "You vira ya.",
          explanation: "**Get back to you** = te dar um retorno.",
          correction: "You heard: **“I'll get back to you on that.”**",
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
          say: "Can we take this offline?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn40S5.mp3"),
          options: [
            "Can we take this online?",
            "Can we take this offline?",
            "Can we talk this offline?",
          ],
          correctAnswer: "Can we take this offline?",
          hint: "Take offline = conversar depois, em particular.",
          explanation: "**Take this offline** = falar disso fora da reunião.",
          correction: "You heard: **“Can we take this offline?”**",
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
          question: "O que está acontecendo?",
          lines: [
            { who: "Raj", speaker: 0, text: "Sorry, can you hear me? My connection is bad." },
            { who: "Manager", speaker: 1, text: "You're breaking up, Raj." },
            { who: "Raj", speaker: 0, text: "Let me turn off my camera." },
            { who: "Manager", speaker: 1, text: "Better now." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn40S6.mp3"),
          options: [
            "They're in an online meeting with a bad connection.",
            "They're in the same room.",
            "Raj is on vacation.",
          ],
          correctAnswer: "They're in an online meeting with a bad connection.",
          hint: "Connection e camera.",
          explanation: "Isso! **Reunião online com conexão ruim**.",
          correction: "A resposta é **They're in an online meeting with a bad connection.**",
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

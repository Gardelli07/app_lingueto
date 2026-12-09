import createLessonScreen from "../../LessonScreen";

// Review (B1-B2), aula 1 (Daily life (sets 1–5)). Set 16 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Laura decidiu?",
          lines: [
            { who: "Friend", speaker: 0, text: "So, did you accept the job offer?" },
            { who: "Laura", speaker: 1, text: "I did. But I asked for one day of remote work, and they said yes." },
            { who: "Friend", speaker: 0, text: "Smart move." },
            { who: "Laura", speaker: 1, text: "I'm starting on the third." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn76S1.mp3"),
          options: [
            "She rejected the job.",
            "She's still thinking.",
            "She accepted the job with one remote day.",
          ],
          correctAnswer: "She accepted the job with one remote day.",
          hint: "Ouça I did. But...",
          explanation: "Isso! Aceitou com **um dia remoto**.",
          correction: "A resposta é **She accepted the job with one remote day.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm running late, sorry!",
          transcript: "I'm **running** late, sorry!",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn76S2.mp3"),
          options: ["raining", "running", "ruining"],
          correctAnswer: "running",
          hint: "Running late = atrasado.",
          explanation: "**Running late** = atrasado.",
          correction: "You heard: “I'm **running** late, sorry!”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Landlord",
          say: "Rent is going up by fifty next year.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn76S3.mp3"),
          options: [
            "Is there any room to negotiate?",
            "Up is a direction.",
            "Fifty is next year.",
          ],
          correctAnswer: "Is there any room to negotiate?",
          hint: "Ele anuncia um aumento.",
          explanation: "Tentar negociar é natural.",
          correction: "The best reply is **“Is there any room to negotiate?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I should have checked the gate.",
          real: "I shoulda checked the gate.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn76S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn76S4R.mp3"),
          options: [
            "I should check the gate.",
            "I could have checked the date.",
            "I should have checked the gate.",
          ],
          correctAnswer: "I should have checked the gate.",
          reductions: [["should have", "shoulda"]],
          hint: "Shoulda = should have.",
          explanation: "Muito bem!",
          correction: "You heard: **“I should have checked the gate.”**",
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
          say: "My card was declined.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn76S5.mp3"),
          options: ["My card was designed.", "My card was declined.", "My car was declined."],
          correctAnswer: "My card was declined.",
          hint: "Declined = recusado.",
          explanation: "**Declined** = recusado.",
          correction: "You heard: **“My card was declined.”**",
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
          question: "Onde eles estão?",
          lines: [
            { who: "Pharmacist", speaker: 0, text: "Take one in the morning, one at night." },
            { who: "Ellen", speaker: 1, text: "With food?" },
            { who: "Pharmacist", speaker: 0, text: "Yes, always with food." },
            { who: "Ellen", speaker: 1, text: "Thanks." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn76S6.mp3"),
          options: ["At a pharmacy.", "At a bank.", "At a gym."],
          correctAnswer: "At a pharmacy.",
          hint: "Instruções de remédio.",
          explanation: "Exato! Na **farmácia**.",
          correction: "A resposta é **At a pharmacy.**",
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

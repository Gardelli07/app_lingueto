import createLessonScreen from "../../LessonScreen";

// Tech & startups (C1-C2), aula 2 (Tech jargon at speed). Set 14 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We need to push the update to production.",
          real: "We needa push the update ta production.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn67S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn67S1R.mp3"),
          options: [
            "We need to push the update to prediction.",
            "We need to pull the update from production.",
            "We need to push the updates to production.",
            "We need to push the update to production.",
          ],
          correctAnswer: "We need to push the update to production.",
          reductions: [["need to", "needa"], ["to production", "ta production"]],
          hint: "Needa, ta.",
          explanation: "**Push to production** = publicar em produção.",
          correction: "You heard: **“We need to push the update to production.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Let me ping you when it's deployed.",
          real: "Lemme ping ya when it's deployed.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn67S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn67S2R.mp3"),
          options: [
            "Let me ping you when it's deployed.",
            "Let me ping you when it's employed.",
            "Let me tell you when it's deployed.",
            "Let me ping you when it's delayed.",
          ],
          correctAnswer: "Let me ping you when it's deployed.",
          reductions: [["let me", "lemme"], ["you", "ya"]],
          hint: "Lemme ping ya.",
          explanation: "**Ping** = mandar mensagem.",
          correction: "You heard: **“Let me ping you when it's deployed.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What do you think about the roadmap?",
          real: "Whaddaya think about the roadmap?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn67S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn67S3R.mp3"),
          options: [
            "What do you think about the road trip?",
            "What did you think about the roadmap?",
            "What do you think about the road map?",
            "What do you think about the roadmap?",
          ],
          correctAnswer: "What do you think about the roadmap?",
          reductions: [["what do you", "whaddaya"]],
          hint: "Whaddaya.",
          explanation: "**Roadmap** = plano de produto.",
          correction: "You heard: **“What do you think about the roadmap?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "There's a bug in the login flow.",
          transcript: "There's a **bug** in the login flow.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn67S4.mp3"),
          options: ["bug", "bag", "big"],
          correctAnswer: "bug",
          hint: "Bug = erro.",
          explanation: "**Bug** = erro de software.",
          correction: "You heard: “There's a **bug** in the login flow.”",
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
          say: "Let's do a quick sync after standup.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn67S5.mp3"),
          options: [
            "Let's do a quick sink after standup.",
            "Let's do a quick sync after standup.",
            "Let's do a quick sync after lunch.",
            "Let's do a quick sync before standup.",
          ],
          correctAnswer: "Let's do a quick sync after standup.",
          hint: "Sync = alinhamento rápido.",
          explanation: "**Standup** = reunião diária rápida.",
          correction: "You heard: **“Let's do a quick sync after standup.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Dev",
          say: "Can you hop on a quick call?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn67S6.mp3"),
          options: [
            "Sure, sending you a link now.",
            "Hop is a jump.",
            "Call me quick.",
            "I'm hopping.",
          ],
          correctAnswer: "Sure, sending you a link now.",
          hint: "Hop on a call = entrar numa ligação.",
          explanation: "Aceitar e mandar o link é prático.",
          correction: "The best reply is **“Sure, sending you a link now.”**",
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

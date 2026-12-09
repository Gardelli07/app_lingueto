import createLessonScreen from "../../LessonScreen";

// Airport (A0-A1), aula 5 (Review of the set). Set 5 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Onde a Emma quer sentar?",
          lines: [
            { who: "Agent", speaker: 0, text: "Do you want a window seat?" },
            { who: "Emma", speaker: 1, text: "No, an aisle seat, please. I like to walk." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn26S1.mp3"),
          options: ["Window seat.", "Middle seat.", "Aisle seat."],
          correctAnswer: "Aisle seat.",
          hint: "Ela diz No e depois escolhe.",
          explanation: "Isso! **Aisle** = corredor.",
          correction: "A resposta é **Aisle seat.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please have your passport ready.",
          transcript: "Please have your passport **ready**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn26S2.mp3"),
          options: ["red", "ready", "really"],
          correctAnswer: "ready",
          hint: "Quer dizer pronto, em mãos.",
          explanation: "**Ready** = pronto.",
          correction: "You heard: “Please have your passport **ready**.”",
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
          say: "What's the purpose of your trip?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn26S3.mp3"),
          options: ["Vacation.", "Gate four.", "Two bags."],
          correctAnswer: "Vacation.",
          hint: "Ele quer saber o motivo da viagem.",
          explanation: "**Vacation** = férias. Resposta curta e certa.",
          correction: "The best reply is **“Vacation.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Are you going to check that bag?",
          real: "Ya gonna check that bag?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn26S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn26S4R.mp3"),
          options: [
            "Are you going to carry that bag?",
            "Did you check that bag?",
            "Are you going to check that bag?",
          ],
          correctAnswer: "Are you going to check that bag?",
          reductions: [["are you", "ya"], ["going to", "gonna"]],
          hint: "Are you some quase todo.",
          explanation: "Muito bem!",
          correction: "You heard: **“Are you going to check that bag?”**",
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
          say: "Your seat is twelve C.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn26S5.mp3"),
          options: [
            "Your seat is twelve B.",
            "Your seat is twelve C.",
            "Your seat is twenty C.",
          ],
          correctAnswer: "Your seat is twelve C.",
          hint: "Ouça o número e a letra.",
          explanation: "**Twelve C** = 12C.",
          correction: "You heard: **“Your seat is twelve C.”**",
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
            { who: "Emma", speaker: 0, text: "I can't find my bag!" },
            { who: "Agent", speaker: 1, text: "Let's check. What color is it?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn26S6.mp3"),
          options: ["Emma lost her bag.", "Emma is buying a bag.", "Emma's flight is delayed."],
          correctAnswer: "Emma lost her bag.",
          hint: "Ela não acha a bolsa.",
          explanation: "Isso! Ela **perdeu a mala**.",
          correction: "A resposta é **Emma lost her bag.**",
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

import createLessonScreen from "../../LessonScreen";

// Hotel (A0-A1), aula 5 (Review of the set). Set 6 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Onde é a piscina?",
          lines: [
            { who: "Mark", speaker: 0, text: "Where is the pool?" },
            { who: "Receptionist", speaker: 1, text: "It's on the roof. Take the elevator to the top floor." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn31S1.mp3"),
          options: ["On the roof.", "In the basement.", "Next to the lobby."],
          correctAnswer: "On the roof.",
          hint: "Roof é o telhado, o topo do prédio.",
          explanation: "Isso! **On the roof** = na cobertura.",
          correction: "A resposta é **On the roof.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The gym is open all night.",
          transcript: "The **gym** is open all night.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn31S2.mp3"),
          options: ["Jim", "game", "gym"],
          correctAnswer: "gym",
          hint: "É a academia.",
          explanation: "**Gym** = academia.",
          correction: "You heard: “The **gym** is open all night.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Receptionist",
          say: "Enjoy your stay!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn31S3.mp3"),
          options: ["I'm staying.", "Thank you!", "Yes, it's room 305."],
          correctAnswer: "Thank you!",
          hint: "É uma frase de despedida simpática.",
          explanation: "**Thank you!** é a resposta natural.",
          correction: "The best reply is **“Thank you!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to leave your bags here?",
          real: "D'ya wanna leave your bags here?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn31S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn31S4R.mp3"),
          options: [
            "Do you want to leave your bags here?",
            "Do you want to live here?",
            "Did you leave your bags here?",
          ],
          correctAnswer: "Do you want to leave your bags here?",
          reductions: [["do you", "d'ya"], ["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“Do you want to leave your bags here?”**",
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
          say: "Checkout is at eleven.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn31S5.mp3"),
          options: ["Checkout is at seven.", "Check-in is at eleven.", "Checkout is at eleven."],
          correctAnswer: "Checkout is at eleven.",
          hint: "Ouça a primeira palavra e o horário.",
          explanation: "**Checkout at eleven** = saída às 11h.",
          correction: "You heard: **“Checkout is at eleven.”**",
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
            { who: "Mark", speaker: 0, text: "Hi, I'm locked out of my room." },
            { who: "Receptionist", speaker: 1, text: "No problem. I'll make you a new key." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn31S6.mp3"),
          options: [
            "Mark is checking out.",
            "Mark can't get into his room.",
            "Mark wants a new room.",
          ],
          correctAnswer: "Mark can't get into his room.",
          hint: "Locked out quer dizer trancado do lado de fora.",
          explanation: "Isso! Ele **ficou trancado para fora** do quarto.",
          correction: "A resposta é **Mark can't get into his room.**",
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

import createLessonScreen from "../../LessonScreen";

// Home & neighbors (A0-A1), aula 2 (Live/leave, sit/seat). Set 9 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Can/can't: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "I live here.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn43S1.mp3"),
          options: ["I live here.", "I leave here.", "I love here."],
          correctAnswer: "I live here.",
          hint: "Live tem um i curto; leave tem um i longo.",
          explanation: "**I live here** = Eu moro aqui.",
          correction: "You heard: **“I live here.”**",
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
          say: "Please sit down.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn43S2.mp3"),
          options: ["Please seat down.", "Please sit town.", "Please sit down."],
          correctAnswer: "Please sit down.",
          hint: "Sit tem i curto.",
          explanation: "**Sit down** = sente-se.",
          correction: "You heard: **“Please sit down.”**",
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
          say: "Can I have a seat?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn43S3.mp3"),
          options: ["Can I have a sit?", "Can I have a seat?", "Can I have a sheet?"],
          correctAnswer: "Can I have a seat?",
          hint: "Seat é o assento, com i longo.",
          explanation: "**A seat** = um lugar para sentar.",
          correction: "You heard: **“Can I have a seat?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We leave at eight.",
          transcript: "We **leave** at eight.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn43S4.mp3"),
          options: ["leave", "live", "love"],
          correctAnswer: "leave",
          hint: "Quer dizer sair.",
          explanation: "**Leave** = sair. Com i longo.",
          correction: "You heard: “We **leave** at eight.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Is this your ship?",
          transcript: "Is this your **ship**?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn43S5.mp3"),
          options: ["sheep", "chip", "ship"],
          correctAnswer: "ship",
          hint: "É um barco grande.",
          explanation: "**Ship** = navio. Sheep = ovelha.",
          correction: "You heard: “Is this your **ship**?”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Diana quer dizer?",
          lines: [
            { who: "Ray", speaker: 0, text: "Do you live here, Diana?" },
            { who: "Diana", speaker: 1, text: "No, I'm just visiting. I leave tomorrow." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn43S6.mp3"),
          options: [
            "She lives here.",
            "She is visiting and leaves tomorrow.",
            "She lives here and leaves today.",
          ],
          correctAnswer: "She is visiting and leaves tomorrow.",
          hint: "Ouça live e leave.",
          explanation: "Isso! Ela **não mora** aqui e **sai amanhã**.",
          correction: "A resposta é **She is visiting and leaves tomorrow.**",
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

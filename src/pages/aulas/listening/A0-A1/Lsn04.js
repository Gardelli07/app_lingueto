import createLessonScreen from "../../LessonScreen";

// Meeting people (A0-A1), aula 3 (Sounds that get mixed up). Set 1 do roteiro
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
          say: "He lives in London.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn04S1.mp3"),
          options: ["He lives in London.", "He leaves London.", "He loves London."],
          correctAnswer: "He lives in London.",
          hint: "Lives (mora) e leaves (sai de) têm vogais diferentes.",
          explanation: "**He lives in London** = Ele mora em Londres.",
          correction: "You heard: **“He lives in London.”**",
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
          say: "Her name is Jen.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn04S2.mp3"),
          options: ["Her name is Jan.", "His name is Jen.", "Her name is Jen."],
          correctAnswer: "Her name is Jen.",
          hint: "Ouça o começo (her ou his) e o nome.",
          explanation: "**Her name is Jen** = O nome dela é Jen.",
          correction: "You heard: **“Her name is Jen.”**",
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
          say: "This is my sister.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn04S3.mp3"),
          options: ["These are my sisters.", "This is my sister.", "This is my mister."],
          correctAnswer: "This is my sister.",
          hint: "This é singular, these é plural.",
          explanation: "**This is my sister** = Esta é minha irmã.",
          correction: "You heard: **“This is my sister.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can speak English.",
          transcript: "I **can** speak English.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn04S4.mp3"),
          options: ["can", "can't", "come"],
          correctAnswer: "can",
          hint: "Ela diz que consegue.",
          explanation: "**Can** = consegue. Na frase afirmativa, o can soa fraco e rápido.",
          correction: "You heard: “I **can** speak English.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can't speak French.",
          transcript: "I **can't** speak French.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn04S5.mp3"),
          options: ["can", "come", "can't"],
          correctAnswer: "can't",
          hint: "Ela diz que não consegue.",
          explanation: "**Can't** = não consegue. O can't tem um som de a mais aberto e forte.",
          correction: "You heard: “I **can't** speak French.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Tom fala?",
          lines: [
            { who: "Mia", speaker: 0, text: "Do you speak Spanish, Tom?" },
            { who: "Tom", speaker: 1, text: "No, I can't. But I can speak Italian." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn04S6.mp3"),
          options: [
            "He speaks Spanish, not Italian.",
            "He speaks Italian, not Spanish.",
            "He speaks Spanish and Italian.",
          ],
          correctAnswer: "He speaks Italian, not Spanish.",
          hint: "Preste atenção em can e can't.",
          explanation: "Isso! Ele **can't** falar espanhol, mas **can** falar italiano.",
          correction: "A resposta é **He speaks Italian, not Spanish.**",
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

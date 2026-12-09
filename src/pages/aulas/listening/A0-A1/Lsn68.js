import createLessonScreen from "../../LessonScreen";

// Free time & sports (A0-A1), aula 2 (Scores and times). Set 14 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The score is three to one.",
          transcript: "The score is **three** to one.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn68S1.mp3"),
          options: ["tree", "free", "three"],
          correctAnswer: "three",
          hint: "É o placar.",
          explanation: "**Three to one** = 3 a 1.",
          correction: "You heard: “The score is **three** to one.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The game starts at seven thirty.",
          transcript: "The game starts at **seven** thirty.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn68S2.mp3"),
          options: ["eleven", "seven", "seventy"],
          correctAnswer: "seven",
          hint: "É o horário do jogo.",
          explanation: "**Seven thirty** = 7h30.",
          correction: "You heard: “The game starts at **seven** thirty.”",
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
          say: "She ran five kilometers.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn68S3.mp3"),
          options: [
            "She ran five kilometers.",
            "She ran nine kilometers.",
            "She ran five kilograms.",
          ],
          correctAnswer: "She ran five kilometers.",
          hint: "Ouça o número e a unidade.",
          explanation: "**Five kilometers** = 5 km.",
          correction: "You heard: **“She ran five kilometers.”**",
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
          say: "We won two to nothing.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn68S4.mp3"),
          options: ["We won two to one.", "We want two to nothing.", "We won two to nothing."],
          correctAnswer: "We won two to nothing.",
          hint: "Nothing = zero no placar.",
          explanation: "**Two to nothing** = 2 a 0.",
          correction: "You heard: **“We won two to nothing.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quem ganhou o jogo?",
          lines: [
            { who: "Joe", speaker: 0, text: "Who won the game?" },
            { who: "Megan", speaker: 1, text: "The Tigers, four to two." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn68S5.mp3"),
          options: ["The Lions.", "The Tigers.", "Nobody."],
          correctAnswer: "The Tigers.",
          hint: "Ouça o nome do time.",
          explanation: "Isso! **The Tigers**, 4 a 2.",
          correction: "A resposta é **The Tigers.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Joe",
          say: "What time is the match?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn68S6.mp3"),
          options: ["At eight o'clock.", "Three to one.", "At the stadium."],
          correctAnswer: "At eight o'clock.",
          hint: "Ele quer um horário.",
          explanation: "**At eight o'clock** = às oito.",
          correction: "The best reply is **“At eight o'clock.”**",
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

import createLessonScreen from "../../LessonScreen";

// Courses & school (B1-B2), aula 1 (Enrolling in a course). Set 11 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que curso o Victor quer fazer?",
          lines: [
            { who: "Advisor", speaker: 0, text: "Which course are you interested in?" },
            { who: "Victor", speaker: 1, text: "The evening photography class." },
            { who: "Advisor", speaker: 0, text: "Great choice. It starts on the twelfth." },
            { who: "Victor", speaker: 1, text: "Is there space left?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn51S1.mp3"),
          options: ["Evening photography.", "Morning photography.", "Evening painting."],
          correctAnswer: "Evening photography.",
          hint: "Ouça depois de interested in.",
          explanation: "Isso! **Evening photography**.",
          correction: "A resposta é **Evening photography.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The course fee is due before the first class.",
          transcript: "The course **fee** is due before the first class.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn51S2.mp3"),
          options: ["free", "feet", "fee"],
          correctAnswer: "fee",
          hint: "É a taxa do curso.",
          explanation: "**Course fee** = taxa do curso.",
          correction: "You heard: “The course **fee** is due before the first class.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Advisor",
          say: "Do you have any experience with photography?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn51S3.mp3"),
          options: [
            "Yes, I'm a photo.",
            "Just with my phone, honestly.",
            "Experience is a word.",
          ],
          correctAnswer: "Just with my phone, honestly.",
          hint: "Ela quer saber seu nível.",
          explanation: "Ser honesto ajuda a escolher o nível.",
          correction: "The best reply is **“Just with my phone, honestly.”**",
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
            { who: "Advisor", speaker: 0, text: "Here's your student ID and the class schedule." },
            { who: "Victor", speaker: 1, text: "Where's room 204?" },
            { who: "Advisor", speaker: 0, text: "Second floor, next to the library." },
            { who: "Victor", speaker: 1, text: "Thanks." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn51S4.mp3"),
          options: ["At a school office.", "At a bank.", "At a hospital."],
          correctAnswer: "At a school office.",
          hint: "Student ID e class schedule.",
          explanation: "Exato! Na **secretaria de uma escola**.",
          correction: "A resposta é **At a school office.**",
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
          say: "Only three spots left.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn51S5.mp3"),
          options: ["Only three spots last.", "Only free spots left.", "Only three spots left."],
          correctAnswer: "Only three spots left.",
          hint: "Ouça o número.",
          explanation: "**Spots left** = vagas restantes.",
          correction: "You heard: **“Only three spots left.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Are you going to need a camera?",
          real: "Ya gonna need a camera?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn51S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn51S6R.mp3"),
          options: [
            "Are you going to buy a camera?",
            "Are you going to need a camera?",
            "Do you need a camera?",
          ],
          correctAnswer: "Are you going to need a camera?",
          reductions: [["are you", "ya"], ["going to", "gonna"]],
          hint: "Are you some quase todo.",
          explanation: "Muito bem!",
          correction: "You heard: **“Are you going to need a camera?”**",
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

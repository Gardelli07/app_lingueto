import createLessonScreen from "../../LessonScreen";

// Overheard (with noise) (C1-C2), aula 5 (Review of the set). Set 11 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o casal da mesa ao lado está planejando?",
          lines: [
            { who: "Man", speaker: 0, text: "I still think we should tell them at dinner." },
            { who: "Woman", speaker: 1, text: "Before or after dessert?" },
            { who: "Man", speaker: 0, text: "After. Let them eat first." },
            { who: "Woman", speaker: 1, text: "OK. They're going to be so surprised we're engaged." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn55S1.mp3"),
          options: [
            "Breaking up.",
            "Opening a restaurant.",
            "A surprise party.",
            "Announcing their engagement.",
          ],
          correctAnswer: "Announcing their engagement.",
          hint: "We're engaged.",
          explanation: "Isso! **Anunciar o noivado**.",
          correction: "A resposta é **Announcing their engagement.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's way too noisy in here.",
          transcript: "It's way too **noisy** in here.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn55S2.mp3"),
          options: ["nosy", "noisy", "noise"],
          correctAnswer: "noisy",
          hint: "Quer dizer barulhento.",
          explanation: "**Way too noisy** = barulhento demais.",
          correction: "You heard: “It's way too **noisy** in here.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Woman",
          say: "Did you catch what he said?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn55S3.mp3"),
          options: [
            "Only half. Something about Friday?",
            "I caught a ball.",
            "He said.",
            "Catch it.",
          ],
          correctAnswer: "Only half. Something about Friday?",
          hint: "Catch = entender.",
          explanation: "Admitir que ouviu só parte é honesto.",
          correction: "The best reply is **“Only half. Something about Friday?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I couldn't make out a word.",
          real: "I couldn' make ou' a word.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn55S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn55S4R.mp3"),
          options: [
            "I couldn't make out a world.",
            "I could make out a word.",
            "I couldn't make out a word.",
            "I couldn't make a word.",
          ],
          correctAnswer: "I couldn't make out a word.",
          reductions: [["couldn't", "couldn'"], ["out", "ou'"]],
          hint: "Os t finais quase somem.",
          explanation: "**Make out** = distinguir.",
          correction: "You heard: **“I couldn't make out a word.”**",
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
          say: "Say that again?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn55S5.mp3"),
          options: ["Say that a gain?", "Say that again?", "Say that, Ken?", "Said that again?"],
          correctAnswer: "Say that again?",
          hint: "Pedido para repetir.",
          explanation: "**Say that again?** = repete?",
          correction: "You heard: **“Say that again?”**",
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
            { who: "Voice", speaker: 0, text: "The next stop is Union Square. Doors opening on the left." },
            { who: "Ines", speaker: 1, text: "This is us, Tom! Come on, grab your bag!" },
            { who: "Voice", speaker: 0, text: "Please stand clear of the closing doors." },
            { who: "Ines", speaker: 1, text: "Hurry!" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn55S6.mp3"),
          options: ["On a subway train.", "On a plane.", "In a taxi.", "In an elevator."],
          correctAnswer: "On a subway train.",
          hint: "Next stop e doors opening.",
          explanation: "Isso! **No metrô**.",
          correction: "A resposta é **On a subway train.**",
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

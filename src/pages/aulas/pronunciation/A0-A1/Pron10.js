import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 10) · TH or F? (Pairs).
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron10S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ · Lesson 10";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THIRST",
      audios: [
        { label: "Audio 1", say: "first", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S1A.mp3") },
        { label: "Audio 2", say: "thirst", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! The second one is THIRST (sede), with the tongue. The first one is FIRST (primeiro), with the lip.",
      wrong: "Listen again: the second one is THIRST, with the tongue. The first one is FIRST, with the lip.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "th",
      caption: "Vista lateral da boca ao produzir /θ/",
      steps: [
        "No F, os dentes de cima tocam o lábio de baixo.",
        "No TH, a ponta da língua aparece entre os dentes. O lábio não participa.",
        "Cuidado: three não é free!",
      ],
      tip: "No espelho: se você vê o lábio encostado nos dentes, é F. Se você vê a língua, é TH.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THREE", pt: "Três", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S3A.mp3") },
        { text: "FREE", pt: "Grátis, livre", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S3B.mp3") },
        { text: "THIRST", pt: "Sede", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S3C.mp3") },
        { text: "FIRST", pt: "Primeiro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S3D.mp3") },
        { text: "MOUTH", pt: "Boca", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. No TH, a língua. No F, o lábio.",
      foco: "th",
      finishLabel: "Continue",
    },
  },
  {
    component: "Exercise37",
    activity: {
      stage: 4,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen and choose the word you heard.",
      pairs: [
        ["THREE", "FREE"],
        ["THIRST", "FIRST"],
        ["THOUGHT", "FOUGHT"],
      ],
      right: "Great! You identified the TH sound!",
      wrong: "Not quite! Listen again and focus on the position of your tongue.",
    },
  },
  {
    component: "Exercise38",
    activity: {
      stage: 5,
      lessonTag: LESSON_TAG,
      title: "Time to use it in real sentences!",
      items: [
        { text: "The first three are free.", pt: "Os três primeiros são de graça.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S5A.mp3") },
        { text: "I’m very thirsty.", pt: "Estou com muita sede.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S5B.mp3") },
        { text: "Open your mouth, please.", pt: "Abra a boca, por favor.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron10S5C.mp3") },
      ],
      tip: "Confira no espelho: cada TH com a língua, cada F com o lábio.",
      foco: "th",
      finishLabel: "Finish lesson",
    },
  },
  {
    key: "lesson-finish",
    type: "finish",
  },
];

export default createLessonScreen(LESSON_SLIDES, {
  storageKey: "@curso_progress_pronunciation_A0-A1",
  nextRouteName: "Pronunciation",
  screenName: "PronunciationA0A1LessonScreen",
});

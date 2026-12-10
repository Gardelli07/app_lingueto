import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 11) · TH or F? (Sentences).
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron11S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ · Lesson 11";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THREE",
      audios: [
        { label: "Audio 1", say: "free", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S1A.mp3") },
        { label: "Audio 2", say: "three", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The second one is THREE (três), with the tongue. The first one is FREE (grátis), with the lip.",
      wrong: "Listen again: the second one is THREE, with the tongue. The first one is FREE, with the lip.",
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
        "Língua entre os dentes para o TH.",
        "Lábio nos dentes para o F.",
        "Em frases, confira cada TH: língua, não lábio.",
      ],
      tip: "Grave a frase e escute: se three soou como free, tente de novo com a língua bem visível.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THOUGHT", pt: "Pensou", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S3A.mp3") },
        { text: "FOUGHT", pt: "Lutou", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S3B.mp3") },
        { text: "THIN", pt: "Fino, magro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S3C.mp3") },
        { text: "FIN", pt: "Barbatana", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S3D.mp3") },
        { text: "BOTH", pt: "Ambos", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. Nenhum TH pode virar F.",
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
        ["THIN", "FIN"],
        ["THRILL", "FRILL"],
        ["DEATH", "DEAF"],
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
        { text: "I thought you fought with him.", pt: "Eu achei que você tinha brigado com ele.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S5A.mp3") },
        { text: "Is it thirty-three or forty-four?", pt: "É trinta e três ou quarenta e quatro?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S5B.mp3") },
        { text: "Both tickets are free.", pt: "Os dois ingressos são de graça.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron11S5C.mp3") },
      ],
      tip: "Fale devagar e confira: língua no TH, lábio no F.",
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

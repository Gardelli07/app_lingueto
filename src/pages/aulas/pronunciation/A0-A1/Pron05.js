import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 5) · TH in Numbers.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron05S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ · Lesson 5";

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
        { label: "Audio 1", say: "three", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S1A.mp3") },
        { label: "Audio 2", say: "tree", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! THREE is the number 3. TREE, with a T, is a plant.",
      wrong: "Listen again: the first one is THREE (três). The second one is TREE (árvore).",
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
        "Coloque a ponta da língua levemente entre os dentes.",
        "Solte o ar.",
        "Não transforme o som em T ou F.",
      ],
      tip: "Nos números (three, thirteen, thirty, third, thousand) o TH vem logo no começo. Antes de cada número, pense: língua para fora!",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THREE", pt: "Três", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S3A.mp3") },
        { text: "THIRTEEN", pt: "Treze", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S3B.mp3") },
        { text: "THIRTY", pt: "Trinta", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S3C.mp3") },
        { text: "THIRD", pt: "Terceiro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S3D.mp3") },
        { text: "THOUSAND", pt: "Mil", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. Em cada número, a língua tem que aparecer antes do resto da palavra.",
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
        ["THREE", "TREE"],
        ["THIRTY", "DIRTY"],
        ["THOUSAND", "TOUSAND"],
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
        { text: "I have three brothers.", pt: "Eu tenho três irmãos.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S5A.mp3") },
        { text: "She is thirty-three.", pt: "Ela tem trinta e três anos.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S5B.mp3") },
        { text: "See you on Thursday the third.", pt: "Te vejo na quinta-feira, dia três.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron05S5C.mp3") },
      ],
      tip: "Números com TH são muito usados: idade, preço, datas. Capriche no TH de cada um.",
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

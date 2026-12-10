import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 8) · TH or T? (Pairs).
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron08S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ · Lesson 8";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THIN",
      audios: [
        { label: "Audio 1", say: "thin", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S1A.mp3") },
        { label: "Audio 2", say: "tin", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! THIN (fino) has the TH. TIN (lata) has a T. The tongue makes the difference.",
      wrong: "Listen again: the first one is THIN, with the tongue between the teeth. The second one is TIN.",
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
        "No T, a língua toca atrás dos dentes de cima e o ar para.",
        "No TH, a língua sai entre os dentes e o ar continua saindo.",
        "T é um estalo curto. TH é um sopro contínuo.",
      ],
      tip: "Espelho na mão: diga “tree” e “three”. Em “three” você tem que ver a ponta da língua. Em “tree”, não.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THREE", pt: "Três", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S3A.mp3") },
        { text: "TREE", pt: "Árvore", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S3B.mp3") },
        { text: "THIN", pt: "Fino, magro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S3C.mp3") },
        { text: "TIN", pt: "Lata", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S3D.mp3") },
        { text: "BOTH", pt: "Ambos", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. As palavras com TH e com T soaram diferentes?",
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
        ["THIN", "TIN"],
        ["BATH", "BAT"],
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
        { text: "There are three trees in the park.", pt: "Há três árvores no parque.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S5A.mp3") },
        { text: "I take a bath every night.", pt: "Eu tomo banho toda noite.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S5B.mp3") },
        { text: "Both of them are thin.", pt: "Os dois são magros.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron08S5C.mp3") },
      ],
      tip: "Nas frases com TH e T juntos, mude a posição da língua a cada palavra.",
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

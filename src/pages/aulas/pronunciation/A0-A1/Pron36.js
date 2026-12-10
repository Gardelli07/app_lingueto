import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 10) · R Speed Round /r/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron36S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ · Lesson 10";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["r", "l"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "RIGHT",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "right", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S1A.mp3") },
        { label: "Audio 2", say: "light", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! RIGHT has R (the tongue doesn't touch). LIGHT has L (the tongue touches).",
      wrong: "Listen again: Audio 1 is RIGHT, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "r",
      caption: "Vista lateral da boca ao produzir o R americano /r/",
      steps: [
        "R: a língua não encosta em nada.",
        "L: a ponta da língua encosta atrás dos dentes.",
        "Agora mais rápido, sem perder o R americano.",
      ],
      tip: "Velocidade só depois da precisão. Se o R virou H ou bateu a língua, desacelere e tente de novo.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      destaque: DESTAQUE,
      items: [
        { text: "RIVER", pt: "Rio", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S3A.mp3") },
        { text: "BROTHER", pt: "Irmão", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S3B.mp3") },
        { text: "WORLD", pt: "Mundo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S3C.mp3") },
        { text: "CORNER", pt: "Esquina", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S3D.mp3") },
        { text: "REALLY", pt: "Realmente", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O R ficou com a língua levantada, sem virar H e sem bater?",
      foco: "r,l",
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
        ["RED", "HEAD"],
        ["RIGHT", "LIGHT"],
        ["CART", "CAT"],
        ["BIRD", "BUD"],
        ["FREE", "FEE"],
      ],
      right: "Great! You heard the American R!",
      wrong: "Not quite! Listen again: for the R, the tongue goes up and back without touching.",
    },
  },
  {
    component: "Exercise38",
    activity: {
      stage: 5,
      lessonTag: LESSON_TAG,
      title: "Time to use it in real sentences!",
      destaque: DESTAQUE,
      items: [
        { text: "Red lorry, yellow lorry.", pt: "Caminhão vermelho, caminhão amarelo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S5A.mp3") },
        { text: "Her brother works on a farm.", pt: "O irmão dela trabalha numa fazenda.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S5B.mp3") },
        { text: "Rory runs around the river.", pt: "O Rory corre em volta do rio.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron36S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada R da frase. Depois repita na velocidade normal.",
      foco: "r,l",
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

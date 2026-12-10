import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 6) · PR, CR, FR, THR /r/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron32S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ · Lesson 6";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["r"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "FREE",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "fee", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S1A.mp3") },
        { label: "Audio 2", say: "free", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The second one is FREE (grátis). Without the R, it's FEE (taxa).",
      wrong: "Listen again: Audio 2 is FREE, said the right way. Audio 1 sounds different.",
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
        "Comece pela primeira consoante: P, C, F ou TH.",
        "Passe direto para o R americano.",
        "Sem vogal no meio: “price”, não “pe-rice”.",
      ],
      tip: "No THR (three, throw), primeiro a língua entre os dentes, depois puxe para trás para o R.",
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
        { text: "PRICE", pt: "Preço", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S3A.mp3") },
        { text: "CRY", pt: "Chorar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S3B.mp3") },
        { text: "FRIEND", pt: "Amigo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S3C.mp3") },
        { text: "THREE", pt: "Três", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S3D.mp3") },
        { text: "PRINT", pt: "Imprimir", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O R ficou com a língua levantada, sem virar H e sem bater?",
      foco: "r",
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
        ["PRAY", "PAY"],
        ["FREE", "FEE"],
        ["CRASH", "CASH"],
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
        { text: "My friend is from France.", pt: "Meu amigo é da França.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S5A.mp3") },
        { text: "We have three free tickets.", pt: "Temos três ingressos grátis.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S5B.mp3") },
        { text: "What’s the price?", pt: "Qual é o preço?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron32S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada R da frase. Depois repita na velocidade normal.",
      foco: "r",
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

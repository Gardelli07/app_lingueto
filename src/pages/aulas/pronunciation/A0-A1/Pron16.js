import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 2) · T Before I /t/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron16S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/t/ · Lesson 2";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["!th", "!ch", "t"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "TICKET",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "chicket", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S1A.mp3") },
        { label: "Audio 2", say: "ticket", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The second one is TICKET with a clean T. The first one turned T into “tch”.",
      wrong: "Listen again: Audio 2 is TICKET, said the right way. Audio 1 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "t",
      caption: "Vista lateral da boca ao produzir /t/",
      steps: [
        "Encoste a ponta da língua logo atrás dos dentes de cima.",
        "Solte o ar de uma vez, num estalo curto.",
        "Não deixe virar “tch”, como no “tia” do português.",
      ],
      tip: "O T antes de I é o maior vício do brasileiro. Diga “ta, te, ti” mantendo o mesmo T nos três: nada de “tchi”.",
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
        { text: "TIP", pt: "Gorjeta, dica", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S3A.mp3") },
        { text: "TICKET", pt: "Ingresso, passagem", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S3B.mp3") },
        { text: "TIGER", pt: "Tigre", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S3C.mp3") },
        { text: "TINY", pt: "Minúsculo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S3D.mp3") },
        { text: "TISSUE", pt: "Lenço de papel", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O T e o D ficaram limpos, sem virar “tch” ou “dj”?",
      foco: "t",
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
        ["TIP", "CHIP"],
        ["TIN", "CHIN"],
        ["TILL", "CHILL"],
      ],
      right: "Great! You heard the clean T and D!",
      wrong: "Not quite! Listen again and keep the tip of your tongue behind your top teeth.",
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
        { text: "I need a ticket.", pt: "Eu preciso de um ingresso.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S5A.mp3") },
        { text: "Leave a tip, please.", pt: "Deixe uma gorjeta, por favor.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S5B.mp3") },
        { text: "Look at that tiny tiger!", pt: "Olha aquele tigre minúsculo!", audioSource: require("../../../../../mp3/PR/A0-A1/Pron16S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada T e D da frase. Depois repita na velocidade normal.",
      foco: "t",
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

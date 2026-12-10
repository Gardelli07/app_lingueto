import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 5) · D Before I /d/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron19S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/d/ · Lesson 5";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["d"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "DID",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "jid", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S1A.mp3") },
        { label: "Audio 2", say: "did", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! The second one is DID, with a clean D.",
      wrong: "Listen again: Audio 2 is DID, said the right way. Audio 1 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "d",
      caption: "Vista lateral da boca ao produzir /d/",
      steps: [
        "Encoste a ponta da língua logo atrás dos dentes de cima.",
        "Solte com a garganta vibrando.",
        "Não deixe virar “dj”, como no “dia” do português.",
      ],
      tip: "Diga “da, de, di” com o mesmo D nos três. Se o “di” virou “dji”, volte e tente de novo bem devagar.",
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
        { text: "DID", pt: "Fez (passado)", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S3A.mp3") },
        { text: "DIFFERENT", pt: "Diferente", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S3B.mp3") },
        { text: "DISH", pt: "Prato", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S3C.mp3") },
        { text: "DIG", pt: "Cavar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S3D.mp3") },
        { text: "DIRECT", pt: "Direto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O T e o D ficaram limpos, sem virar “tch” ou “dj”?",
      foco: "d",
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
        ["DIM", "GYM"],
        ["DIG", "JIG"],
        ["DILL", "JILL"],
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
        { text: "Did you see it?", pt: "Você viu?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S5A.mp3") },
        { text: "This dish is different.", pt: "Este prato é diferente.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S5B.mp3") },
        { text: "What did you have for dinner?", pt: "O que você jantou?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron19S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada T e D da frase. Depois repita na velocidade normal.",
      foco: "d",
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

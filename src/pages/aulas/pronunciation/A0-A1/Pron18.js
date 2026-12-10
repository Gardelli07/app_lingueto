import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 4) · Meet the D /d/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron18S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/d/ · Lesson 4";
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
      word: "DINNER",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "dinner", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S1A.mp3") },
        { label: "Audio 2", say: "jinner", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! DINNER starts with a clean D. “Jinner” sounds like the Brazilian “dia”.",
      wrong: "Listen again: Audio 1 is DINNER, said the right way. Audio 2 sounds different.",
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
      tip: "Pense no D de “dado”, nunca no D de “dia”. Em inglês o D é sempre o D de “dado”.",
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
        { text: "DAY", pt: "Dia", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S3A.mp3") },
        { text: "DOG", pt: "Cachorro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S3B.mp3") },
        { text: "DESK", pt: "Mesa de trabalho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S3C.mp3") },
        { text: "DINNER", pt: "Jantar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S3D.mp3") },
        { text: "DEEP", pt: "Fundo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S3E.mp3") },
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
        ["DEEP", "JEEP"],
        ["DIM", "GYM"],
        ["DEAN", "JEAN"],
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
        { text: "Dinner is at seven.", pt: "O jantar é às sete.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S5A.mp3") },
        { text: "My dog is very big.", pt: "Meu cachorro é muito grande.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S5B.mp3") },
        { text: "The pool is deep.", pt: "A piscina é funda.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron18S5C.mp3") },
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

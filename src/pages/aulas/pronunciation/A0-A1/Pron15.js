import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 1) · Meet the T /t/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron15S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/t/ · Lesson 1";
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
      word: "TEA",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "tea", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S1A.mp3") },
        { label: "Audio 2", say: "chee", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! In English, T before I or E stays a clean T. “Chee” sounds like the Brazilian “tia”.",
      wrong: "Listen again: Audio 1 is TEA, said the right way. Audio 2 sounds different.",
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
      tip: "Pense no T de “tatu”, nunca no T de “tia”. Em inglês o T é sempre o T de “tatu”.",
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
        { text: "TEA", pt: "Chá", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S3A.mp3") },
        { text: "TEAM", pt: "Time, equipe", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S3B.mp3") },
        { text: "TEN", pt: "Dez", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S3C.mp3") },
        { text: "TIME", pt: "Tempo, hora", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S3D.mp3") },
        { text: "TAXI", pt: "Táxi", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S3E.mp3") },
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
        ["TEASE", "CHEESE"],
        ["TIN", "CHIN"],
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
        { text: "I drink tea at ten.", pt: "Eu tomo chá às dez.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S5A.mp3") },
        { text: "Our team is the best.", pt: "Nosso time é o melhor.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S5B.mp3") },
        { text: "Let’s take a taxi.", pt: "Vamos pegar um táxi.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron15S5C.mp3") },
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

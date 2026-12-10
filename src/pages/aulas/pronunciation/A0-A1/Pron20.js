import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 6) · D Before E /d/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron20S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/d/ · Lesson 6";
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
      word: "DEEP",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "deep", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S1A.mp3") },
        { label: "Audio 2", say: "jeep", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! DEEP (fundo) has D. JEEP (o carro) has J.",
      wrong: "Listen again: Audio 1 is DEEP, said the right way. Audio 2 sounds different.",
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
      tip: "Antes de E o D fica limpo também: deep, dear, deal, desk. Ponta da língua atrás dos dentes, sempre.",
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
        { text: "DEEP", pt: "Fundo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S3A.mp3") },
        { text: "DEAR", pt: "Querido", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S3B.mp3") },
        { text: "DEAL", pt: "Acordo, negócio", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S3C.mp3") },
        { text: "DESK", pt: "Mesa de trabalho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S3D.mp3") },
        { text: "DENTIST", pt: "Dentista", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S3E.mp3") },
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
        ["DEAN", "JEAN"],
        ["DEBT", "JET"],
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
        { text: "I’m going to the dentist.", pt: "Vou ao dentista.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S5A.mp3") },
        { text: "It’s a good deal.", pt: "É um bom negócio.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S5B.mp3") },
        { text: "The lake is very deep.", pt: "O lago é muito fundo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron20S5C.mp3") },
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

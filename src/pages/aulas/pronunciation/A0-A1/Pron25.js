import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 11) · T and D in Sentences /t/ + /d/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron25S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/t/ + /d/ · Lesson 11";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["!th", "!ch", "t", "d"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "TODAY",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "today", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S1A.mp3") },
        { label: "Audio 2", say: "chooday", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! TODAY starts with a clean T.",
      wrong: "Listen again: Audio 1 is TODAY, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "t",
      caption: "Vista lateral da boca ao produzir /t/ e /d/",
      steps: [
        "Encontre todos os T e D da frase antes de falar.",
        "Língua atrás dos dentes em todos eles.",
        "Nenhum vira “tch” ou “dj”, nem no meio nem no fim.",
      ],
      tip: "Leia a frase devagar uma vez, conferindo cada T e D. Depois fale na velocidade normal.",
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
        { text: "TODAY", pt: "Hoje", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S3A.mp3") },
        { text: "STUDENT", pt: "Estudante", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S3B.mp3") },
        { text: "TIRED", pt: "Cansado", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S3C.mp3") },
        { text: "DIDN'T", pt: "Não (passado)", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S3D.mp3") },
        { text: "DIFFICULT", pt: "Difícil", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O T e o D ficaram limpos, sem virar “tch” ou “dj”?",
      foco: "t,d",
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
        ["DEEP", "JEEP"],
        ["TEASE", "CHEESE"],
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
        { text: "I didn’t eat today.", pt: "Eu não comi hoje.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S5A.mp3") },
        { text: "The students are tired.", pt: "Os alunos estão cansados.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S5B.mp3") },
        { text: "This test is difficult.", pt: "Esta prova é difícil.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron25S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada T e D da frase. Depois repita na velocidade normal.",
      foco: "t,d",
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

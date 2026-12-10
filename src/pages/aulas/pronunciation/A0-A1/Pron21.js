import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 7) · T at the End /t/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron21S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/t/ · Lesson 7";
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
      word: "CAT",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "cat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S1A.mp3") },
        { label: "Audio 2", say: "catchy", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! CAT ends with a short T. Don't add “chee” at the end.",
      wrong: "Listen again: Audio 1 is CAT, said the right way. Audio 2 sounds different.",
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
        "Termine a palavra com a língua encostada atrás dos dentes.",
        "O T final é curtinho, quase sem ar.",
        "Não coloque “tchi” nem “i” depois do T.",
      ],
      tip: "Imagine que a palavra acaba de repente: “cat.” Ponto final. Nada de “catchi”.",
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
        { text: "CAT", pt: "Gato", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S3A.mp3") },
        { text: "EAT", pt: "Comer", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S3B.mp3") },
        { text: "HOT", pt: "Quente", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S3C.mp3") },
        { text: "GREAT", pt: "Ótimo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S3D.mp3") },
        { text: "NIGHT", pt: "Noite", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S3E.mp3") },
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
        ["EAT", "EACH"],
        ["WHAT", "WATCH"],
        ["BAT", "BATCH"],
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
        { text: "The cat is hot.", pt: "O gato está com calor.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S5A.mp3") },
        { text: "Let’s eat at eight.", pt: "Vamos comer às oito.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S5B.mp3") },
        { text: "Good night!", pt: "Boa noite!", audioSource: require("../../../../../mp3/PR/A0-A1/Pron21S5C.mp3") },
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

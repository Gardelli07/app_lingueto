import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 7) · R Between Vowels /r/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron33S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ · Lesson 7";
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
      word: "VERY",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "very", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S1A.mp3") },
        { label: "Audio 2", say: "veddy", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! VERY has the American R. When the tongue taps, like in “caro”, it sounds like “veddy”.",
      wrong: "Listen again: Audio 1 is VERY, said the right way. Audio 2 sounds different.",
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
        "Entre vogais, a língua NÃO bate no céu da boca.",
        "Ela fica levantada para trás, como no começo da palavra.",
        "O som é contínuo: “ve-rrry”.",
      ],
      tip: "O R de “caro” bate a língua. O R americano nunca bate. Diga “sorry” bem devagar, segurando o R.",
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
        { text: "VERY", pt: "Muito", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S3A.mp3") },
        { text: "SORRY", pt: "Desculpa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S3B.mp3") },
        { text: "CARROT", pt: "Cenoura", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S3C.mp3") },
        { text: "STORY", pt: "História", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S3D.mp3") },
        { text: "AROUND", pt: "Ao redor", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S3E.mp3") },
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
        ["CORRECT", "COLLECT"],
        ["ARRIVE", "ALIVE"],
        ["BERRY", "BELLY"],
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
        { text: "I’m very sorry.", pt: "Sinto muito.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S5A.mp3") },
        { text: "She told me a story.", pt: "Ela me contou uma história.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S5B.mp3") },
        { text: "Carrots are orange.", pt: "Cenouras são laranja.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron33S5C.mp3") },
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

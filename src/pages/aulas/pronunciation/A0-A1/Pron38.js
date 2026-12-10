import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The H Sound (Set 4, aula 1) · Meet the H /h/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron38S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/h/ · Lesson 1";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["!th", "!sh", "!ch", "!gh", "!ph", "h"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "HAPPY",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "happy", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S1A.mp3") },
        { label: "Audio 2", say: "appy", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! In English the H is pronounced: a soft breath before the vowel. Without it, HAPPY becomes “appy”.",
      wrong: "Listen again: Audio 1 is HAPPY, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "h",
      caption: "Vista lateral da boca ao produzir /h/",
      steps: [
        "Abra a boca na posição da vogal que vem depois.",
        "Solte um ar suave, como quem embaça um espelho.",
        "Não raspe a garganta: o H inglês é bem leve.",
      ],
      tip: "Bafeje no espelho: “haaa”. Esse é o H inglês. É parecido com o R de “rato”, só que bem mais suave.",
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
        { text: "HELLO", pt: "Olá", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S3A.mp3") },
        { text: "HAPPY", pt: "Feliz", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S3B.mp3") },
        { text: "HOUSE", pt: "Casa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S3C.mp3") },
        { text: "HOME", pt: "Lar, casa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S3D.mp3") },
        { text: "HELP", pt: "Ajuda", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O H saiu como um sopro leve, sem raspar a garganta?",
      foco: "hh",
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
        ["HAT", "AT"],
        ["HEART", "ART"],
        ["HAIR", "AIR"],
      ],
      right: "Great! You heard the H!",
      wrong: "Not quite! Listen again: the H is a soft breath before the vowel.",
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
        { text: "Hello, how are you?", pt: "Olá, como vai?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S5A.mp3") },
        { text: "I’m happy at home.", pt: "Estou feliz em casa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S5B.mp3") },
        { text: "Can you help me?", pt: "Você pode me ajudar?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron38S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada H da frase: falado ou mudo? Depois repita na velocidade normal.",
      foco: "hh",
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

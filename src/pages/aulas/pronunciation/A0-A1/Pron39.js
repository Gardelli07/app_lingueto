import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The H Sound (Set 4, aula 2) · H at the Start /h/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron39S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/h/ · Lesson 2";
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
      word: "HEAT",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "eat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S1A.mp3") },
        { label: "Audio 2", say: "heat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The second one is HEAT (calor). Without the H, it's EAT (comer).",
      wrong: "Listen again: Audio 2 is HEAT, said the right way. Audio 1 sounds different.",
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
      tip: "Brasileiros costumam engolir o H no começo. Treine com pares: eat/heat, old/hold, ill/hill.",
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
        { text: "HAND", pt: "Mão", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S3A.mp3") },
        { text: "HEAD", pt: "Cabeça", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S3B.mp3") },
        { text: "HOT", pt: "Quente", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S3C.mp3") },
        { text: "HIGH", pt: "Alto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S3D.mp3") },
        { text: "HUNGRY", pt: "Com fome", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S3E.mp3") },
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
        ["HEAT", "EAT"],
        ["HILL", "ILL"],
        ["HOLD", "OLD"],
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
        { text: "My hands are hot.", pt: "Minhas mãos estão quentes.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S5A.mp3") },
        { text: "Hold my hand.", pt: "Segure minha mão.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S5B.mp3") },
        { text: "I’m very hungry.", pt: "Estou com muita fome.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron39S5C.mp3") },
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

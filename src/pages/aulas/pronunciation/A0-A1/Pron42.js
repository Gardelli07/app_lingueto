import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The H Sound (Set 4, aula 5) · H Review Test /h/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron42S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/h/ · Lesson 5";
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
        { label: "Audio 1", say: "heat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S1A.mp3") },
        { label: "Audio 2", say: "eat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! HEAT has the H. EAT doesn't.",
      wrong: "Listen again: Audio 1 is HEAT, said the right way. Audio 2 sounds different.",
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
        "H falado: um sopro leve antes da vogal.",
        "H mudo: hour, honest, honor, heir.",
        "WHO, WHOSE, WHOLE: som de H, W mudo.",
      ],
      tip: "Revisão: sopro leve, sem raspar a garganta. E lembre do AN antes do H mudo.",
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
        { text: "HELLO", pt: "Olá", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S3A.mp3") },
        { text: "HOUR", pt: "Hora", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S3B.mp3") },
        { text: "HOUSE", pt: "Casa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S3C.mp3") },
        { text: "WHO", pt: "Quem", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S3D.mp3") },
        { text: "HONEST", pt: "Honesto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S3E.mp3") },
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
        ["HOLD", "OLD"],
        ["HEART", "ART"],
        ["HILL", "ILL"],
        ["HEIR", "HAIR"],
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
        { text: "Happy birthday, Helen!", pt: "Feliz aniversário, Helen!", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S5A.mp3") },
        { text: "I’ll call you in an hour.", pt: "Te ligo daqui a uma hora.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S5B.mp3") },
        { text: "Who has my hat?", pt: "Quem está com meu chapéu?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron42S5C.mp3") },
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

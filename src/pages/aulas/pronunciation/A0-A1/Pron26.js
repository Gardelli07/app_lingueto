import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 12) · T and D Review Test /t/ + /d/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron26S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/t/ + /d/ · Lesson 12";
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
      word: "TEAM",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "cheem", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S1A.mp3") },
        { label: "Audio 2", say: "team", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The second one is TEAM, with a clean T.",
      wrong: "Listen again: Audio 2 is TEAM, said the right way. Audio 1 sounds different.",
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
        "T e D: ponta da língua atrás dos dentes de cima.",
        "Nunca “tch” nem “dj” antes de I ou E.",
        "No fim da palavra, som curto, sem “i” depois.",
      ],
      tip: "Revisão: T de “tatu” e D de “dado”, nunca T de “tia” nem D de “dia”.",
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
        { text: "TEA", pt: "Chá", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S3A.mp3") },
        { text: "DID", pt: "Fez (passado)", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S3B.mp3") },
        { text: "TICKET", pt: "Ingresso", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S3C.mp3") },
        { text: "DINNER", pt: "Jantar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S3D.mp3") },
        { text: "GREAT", pt: "Ótimo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S3E.mp3") },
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
        ["DIM", "GYM"],
        ["TEST", "CHEST"],
        ["DEEP", "JEEP"],
        ["EAT", "EACH"],
        ["BAD", "BADGE"],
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
        { text: "Did you take the ticket?", pt: "Você pegou o ingresso?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S5A.mp3") },
        { text: "Ten students went to dinner.", pt: "Dez alunos foram jantar.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S5B.mp3") },
        { text: "Tea is great at night.", pt: "Chá é ótimo à noite.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron26S5C.mp3") },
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

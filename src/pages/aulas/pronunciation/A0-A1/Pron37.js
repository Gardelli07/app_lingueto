import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 11) · R Review Test /r/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron37S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ · Lesson 11";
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
      word: "REAL",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "heel", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S1A.mp3") },
        { label: "Audio 2", say: "real", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! REAL starts with the American R. With the R of “rato” it sounds like HEEL.",
      wrong: "Listen again: Audio 2 is REAL, said the right way. Audio 1 sounds different.",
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
        "Língua levantada para trás, sem encostar.",
        "No começo: nunca o R de “rato”. No meio: nunca o R que bate.",
        "No fim: não engula o R.",
      ],
      tip: "Revisão: R caipira em todas as posições. Grave as frases e compare com o modelo.",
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
        { text: "RED", pt: "Vermelho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S3A.mp3") },
        { text: "TRAIN", pt: "Trem", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S3B.mp3") },
        { text: "VERY", pt: "Muito", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S3C.mp3") },
        { text: "CAR", pt: "Carro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S3D.mp3") },
        { text: "BIRD", pt: "Pássaro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S3E.mp3") },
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
        ["RED", "HEAD"],
        ["ROPE", "HOPE"],
        ["BREAD", "BED"],
        ["FREE", "FEE"],
        ["CART", "CAT"],
        ["WORD", "WOOD"],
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
        { text: "I’m really sorry.", pt: "Sinto muito mesmo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S5A.mp3") },
        { text: "Bring your friend to the party.", pt: "Traga seu amigo para a festa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S5B.mp3") },
        { text: "Her car is red.", pt: "O carro dela é vermelho.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron37S5C.mp3") },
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

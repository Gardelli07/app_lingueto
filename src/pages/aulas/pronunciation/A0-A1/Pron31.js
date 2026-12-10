import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 5) · TR, DR, BR, GR /r/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron31S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ · Lesson 5";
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
      word: "BREAD",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "bread", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S1A.mp3") },
        { label: "Audio 2", say: "bed", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! BREAD (pão) has the R. Without the R, it becomes BED (cama).",
      wrong: "Listen again: Audio 1 is BREAD, said the right way. Audio 2 sounds different.",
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
        "Comece pela primeira consoante: T, D, B ou G.",
        "Passe direto para o R americano.",
        "Não coloque vogal no meio: é “train”, não “te-rain”.",
      ],
      tip: "Junte as duas consoantes numa só: “trrr-ain”, “drrr-ink”, “brrr-ead”.",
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
        { text: "TRAIN", pt: "Trem", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S3A.mp3") },
        { text: "DRINK", pt: "Beber", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S3B.mp3") },
        { text: "BREAD", pt: "Pão", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S3C.mp3") },
        { text: "GREEN", pt: "Verde", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S3D.mp3") },
        { text: "TRUE", pt: "Verdadeiro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S3E.mp3") },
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
        ["BREAD", "BED"],
        ["TREE", "TEA"],
        ["DRY", "DIE"],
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
        { text: "I drink green tea.", pt: "Eu bebo chá verde.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S5A.mp3") },
        { text: "Take the train.", pt: "Pegue o trem.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S5B.mp3") },
        { text: "Bring some bread, please.", pt: "Traga pão, por favor.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron31S5C.mp3") },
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

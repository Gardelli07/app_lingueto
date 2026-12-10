import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 9) · ER, IR, UR /ɝ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron35S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɝ/ · Lesson 9";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["ear", "er", "ir", "ur", "or", "r"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "BIRD",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "bed", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S1A.mp3") },
        { label: "Audio 2", say: "bird", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! BIRD has the long American R sound. BED doesn't.",
      wrong: "Listen again: Audio 2 is BIRD, said the right way. Audio 1 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "er",
      caption: "Vista lateral da boca ao produzir /ɝ/ (ER, IR, UR)",
      steps: [
        "ER, IR, UR e WOR têm o mesmo som.",
        "A língua fica levantada para trás o tempo todo.",
        "É um “rrr” longo, sem vogal clara antes.",
      ],
      tip: "Her, bird, nurse e work rimam no som do meio. Se você disse “bérd” ou “nãrse”, tente de novo só com o “rrr”.",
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
        { text: "HER", pt: "Dela, ela", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S3A.mp3") },
        { text: "BIRD", pt: "Pássaro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S3B.mp3") },
        { text: "NURSE", pt: "Enfermeira", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S3C.mp3") },
        { text: "WORK", pt: "Trabalho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S3D.mp3") },
        { text: "GIRL", pt: "Menina", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O R ficou com a língua levantada, sem virar H e sem bater?",
      foco: "er",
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
        ["BIRD", "BUD"],
        ["WORK", "WALK"],
        ["HURT", "HUT"],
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
        { text: "The girl works as a nurse.", pt: "A menina trabalha como enfermeira.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S5A.mp3") },
        { text: "Her birthday is on Thursday.", pt: "O aniversário dela é na quinta.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S5B.mp3") },
        { text: "Learn a new word.", pt: "Aprenda uma palavra nova.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron35S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada R da frase. Depois repita na velocidade normal.",
      foco: "er",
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

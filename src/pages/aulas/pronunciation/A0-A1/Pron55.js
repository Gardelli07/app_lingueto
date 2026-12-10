import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 13) · Walk or Work? (Learn) /ɔ/ x /ɝ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron55S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɔ/ x /ɝ/ · Lesson 13";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = [];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "W[OR]K",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "work", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S1A.mp3") },
        { label: "Audio 2", say: "walk", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! WORK has the American R sound. WALK has an open “ó”.",
      wrong: "Listen again: Audio 1 is WORK, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "ao-er",
      caption: "A boca de frente nos dois sons: /ɔ/ x /ɝ/",
      steps: [
        "/ɔ/ (walk): boca aberta e arredondada, como “ó”. O L é mudo.",
        "/ɝ/ (work): língua levantada para trás, o R americano.",
        "Não fale work como “uórk”: não tem “ó”.",
      ],
      tip: "WALK não tem L: diga “wók”. WORK tem R: “wrrrk”.",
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
        { text: "W[A]LK", pt: "Caminhar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S3A.mp3") },
        { text: "W[OR]K", pt: "Trabalhar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S3B.mp3") },
        { text: "T[A]LK", pt: "Conversar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S3C.mp3") },
        { text: "W[OR]D", pt: "Palavra", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S3D.mp3") },
        { text: "W[OR]LD", pt: "Mundo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "er,ao",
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
        ["WORK", "WALK"],
        ["BURN", "BORN"],
        ["TURN", "TORN"],
      ],
      right: "Great! You heard the right vowel!",
      wrong: "Not quite! Listen again and pay attention to the length and the shape of the vowel.",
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
        { text: "I w[a]lk to w[or]k.", pt: "Eu vou a pé para o trabalho.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S5A.mp3") },
        { text: "Let’s t[a]lk.", pt: "Vamos conversar.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S5B.mp3") },
        { text: "L[ear]n a new w[or]d.", pt: "Aprenda uma palavra nova.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron55S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "er,ao",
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

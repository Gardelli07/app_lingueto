import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 14) · Walk or Work? (Pairs) /ɔ/ x /ɝ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron56S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɔ/ x /ɝ/ · Lesson 14";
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
      word: "SH[IR]T",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "shirt", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S1A.mp3") },
        { label: "Audio 2", say: "short", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! SHIRT (camisa) has /ɝ/. SHORT (curto) has /ɔr/.",
      wrong: "Listen again: Audio 1 is SHIRT, said the right way. Audio 2 sounds different.",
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
        "/ɝ/: só o R americano, sem vogal clara antes.",
        "/ɔr/: um “ó” e depois o R.",
        "Uma vogal errada muda a palavra: shirt e short.",
      ],
      tip: "IR, UR, ER e WOR: som /ɝ/. OR: “ó” e depois o R.",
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
        { text: "SH[IR]T", pt: "Camisa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S3A.mp3") },
        { text: "SH[O]RT", pt: "Curto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S3B.mp3") },
        { text: "B[IR]D", pt: "Pássaro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S3C.mp3") },
        { text: "B[OA]RD", pt: "Quadro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S3D.mp3") },
        { text: "F[IR]ST", pt: "Primeiro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S3E.mp3") },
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
        ["SHIRT", "SHORT"],
        ["BURN", "BORN"],
        ["WORD", "WARD"],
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
        { text: "This sh[ir]t is sh[o]rt.", pt: "Esta camisa é curta.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S5A.mp3") },
        { text: "The b[ir]d is on the b[oa]rd.", pt: "O pássaro está no quadro.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S5B.mp3") },
        { text: "I was f[ir]st.", pt: "Eu fui o primeiro.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron56S5C.mp3") },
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

import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 21) · Vowels Review Test.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron63S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "Vowels · Lesson 21";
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
      word: "W[A]LK",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "walk", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S1A.mp3") },
        { label: "Audio 2", say: "work", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! WALK has an open “ó”. The second one is WORK.",
      wrong: "Listen again: Audio 1 is WALK, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: null,
      steps: [
        "Longas: sheep, fool. Curtas: ship, full.",
        "Abertas: bad, cat, hot. Relaxada: cut.",
        "Com R americano: work, shirt.",
      ],
      tip: "Revisão final: espelho para ver a boca e atenção ao tamanho de cada vogal.",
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
        { text: "SH[EE]P", pt: "Ovelha", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S3A.mp3") },
        { text: "B[OO]K", pt: "Livro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S3B.mp3") },
        { text: "M[A]N", pt: "Homem", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S3C.mp3") },
        { text: "L[U]NCH", pt: "Almoço", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S3D.mp3") },
        { text: "PH[O]NE", pt: "Telefone", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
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
        ["SEAT", "SIT"],
        ["LOOK", "LUKE"],
        ["PAN", "PEN"],
        ["BUG", "BAG"],
        ["SHIRT", "SHORT"],
        ["GOAT", "GOT"],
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
        { text: "I n[ee]d to w[or]k th[i]s w[ee]k.", pt: "Eu preciso trabalhar esta semana.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S5A.mp3") },
        { text: "The m[a]n t[oo]k a g[oo]d b[oo]k.", pt: "O homem pegou um bom livro.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S5B.mp3") },
        { text: "L[e]t’s h[a]ve l[u]nch [a]t h[o]me.", pt: "Vamos almoçar em casa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron63S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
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

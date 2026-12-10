import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 19) · Mixed Vowels 1.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron61S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "Vowels · Lesson 19";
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
      word: "S[EA]T",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "seat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S1A.mp3") },
        { label: "Audio 2", say: "sit", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! SEAT is long. The second one is SIT.",
      wrong: "Listen again: Audio 1 is SEAT, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: null,
      steps: [
        "Ouça cada vogal com atenção.",
        "Longa ou curta? Aberta ou fechada?",
        "Confira no espelho a boca de cada som.",
      ],
      tip: "Revise os pares: ship/sheep, full/fool, bed/bad, cat/cut, walk/work e hot/home.",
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
        { text: "SH[EE]P", pt: "Ovelha", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S3A.mp3") },
        { text: "F[OO]L", pt: "Bobo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S3B.mp3") },
        { text: "B[A]D", pt: "Ruim", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S3C.mp3") },
        { text: "C[U]P", pt: "Xícara", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S3D.mp3") },
        { text: "W[OR]K", pt: "Trabalho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S3E.mp3") },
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
        ["SHEEP", "SHIP"],
        ["POOL", "PULL"],
        ["BAD", "BED"],
        ["CUT", "CAT"],
        ["WORK", "WALK"],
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
        { text: "S[i]t [i]n the s[ea]t by the p[oo]l.", pt: "Sente-se na cadeira perto da piscina.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S5A.mp3") },
        { text: "The m[a]n h[a]d a c[u]p of t[ea].", pt: "O homem tomou uma xícara de chá.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S5B.mp3") },
        { text: "I w[a]lk to w[or]k [e]very day.", pt: "Eu vou a pé para o trabalho todo dia.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron61S5C.mp3") },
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

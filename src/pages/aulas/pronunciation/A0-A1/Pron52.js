import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 10) · Cat or Cut? (Learn) /æ/ x /ʌ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron52S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/æ/ x /ʌ/ · Lesson 10";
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
      word: "C[U]T",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "cut", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S1A.mp3") },
        { label: "Audio 2", say: "cat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! CUT has the short, relaxed /ʌ/. The second one sounds like CAT.",
      wrong: "Listen again: Audio 1 is CUT, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "ae-ah",
      caption: "A boca de frente nos dois sons: /æ/ x /ʌ/",
      steps: [
        "/æ/ (cat): boca bem aberta, entre “é” e “a”.",
        "/ʌ/ (cut): boca meio aberta, som curto, como o “a” de “cama”.",
        "Não fale cut como “cút”: o U aqui não é “u”.",
      ],
      tip: "CUP, BUS, SUN, LOVE e MONEY têm o som /ʌ/: um “a” curto e relaxado, nunca “u”.",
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
        { text: "C[U]T", pt: "Cortar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S3A.mp3") },
        { text: "C[U]P", pt: "Xícara", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S3B.mp3") },
        { text: "B[U]S", pt: "Ônibus", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S3C.mp3") },
        { text: "S[U]N", pt: "Sol", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S3D.mp3") },
        { text: "L[O]VE", pt: "Amor", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "ah,ae",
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
        ["CUT", "CAT"],
        ["CUP", "CAP"],
        ["BUG", "BAG"],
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
        { text: "I l[o]ve the s[u]n.", pt: "Eu amo o sol.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S5A.mp3") },
        { text: "Take the b[u]s.", pt: "Pegue o ônibus.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S5B.mp3") },
        { text: "A c[u]p of coffee, please.", pt: "Uma xícara de café, por favor.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron52S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "ah,ae",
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

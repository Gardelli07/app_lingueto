import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 6) · Full or Fool? (Sentences) /ʊ/ x /uː/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron48S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ʊ/ x /uː/ · Lesson 6";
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
      word: "C[OU]LD",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "could", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S1A.mp3") },
        { label: "Audio 2", say: "cooed", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! COULD has a short sound. The second one is too long.",
      wrong: "Listen again: Audio 1 is COULD, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "uw-uh",
      caption: "A boca de frente nos dois sons: /ʊ/ x /uː/",
      steps: [
        "Encontre as vogais longas e curtas da frase antes de falar.",
        "Confira a boca de cada vogal.",
        "Fale devagar, depois na velocidade normal.",
      ],
      tip: "Look, book, good, could, would e should: todas com o U curto.",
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
        { text: "W[OO]D", pt: "Madeira", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S3A.mp3") },
        { text: "SH[OE]", pt: "Sapato", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S3B.mp3") },
        { text: "N[EW]", pt: "Novo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S3C.mp3") },
        { text: "P[U]T", pt: "Colocar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S3D.mp3") },
        { text: "TW[O]", pt: "Dois", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "uh,uw",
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
        ["COULD", "COOED"],
        ["WOOD", "WOOED"],
        ["FULL", "FOOL"],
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
        { text: "This b[oo]k is very g[oo]d.", pt: "Este livro é muito bom.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S5A.mp3") },
        { text: "P[u]t on your n[ew] sh[oe]s.", pt: "Calce seus sapatos novos.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S5B.mp3") },
        { text: "L[oo]k at the f[u]ll m[oo]n.", pt: "Olha a lua cheia.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron48S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "uh,uw",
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

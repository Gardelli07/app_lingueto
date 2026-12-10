import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 9) · Bed or Bad? (Sentences) /e/ x /æ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron51S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/e/ x /æ/ · Lesson 9";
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
      word: "C[A]T",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "cat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S1A.mp3") },
        { label: "Audio 2", say: "ket", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! CAT has the open /æ/.",
      wrong: "Listen again: Audio 1 is CAT, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "eh-ae",
      caption: "A boca de frente nos dois sons: /e/ x /æ/",
      steps: [
        "Encontre as vogais longas e curtas da frase antes de falar.",
        "Confira a boca de cada vogal.",
        "Fale devagar, depois na velocidade normal.",
      ],
      tip: "Cat, black, happy, man: boca bem aberta. Red, bed, pen: boca média.",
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
        { text: "C[A]T", pt: "Gato", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S3A.mp3") },
        { text: "BL[A]CK", pt: "Preto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S3B.mp3") },
        { text: "H[A]PPY", pt: "Feliz", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S3C.mp3") },
        { text: "R[E]D", pt: "Vermelho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S3D.mp3") },
        { text: "BR[EA]D", pt: "Pão", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "ae,eh",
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
        ["PAT", "PET"],
        ["TAN", "TEN"],
        ["MAT", "MET"],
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
        { text: "Th[a]t m[a]n is v[e]ry h[a]ppy.", pt: "Aquele homem está muito feliz.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S5A.mp3") },
        { text: "My c[a]t is bl[a]ck.", pt: "Meu gato é preto.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S5B.mp3") },
        { text: "The br[ea]d is on the b[e]d.", pt: "O pão está na cama.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron51S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "ae,eh",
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

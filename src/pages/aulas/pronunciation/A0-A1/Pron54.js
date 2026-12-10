import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 12) · Cat or Cut? (Sentences) /æ/ x /ʌ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron54S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/æ/ x /ʌ/ · Lesson 12";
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
      word: "L[U]NCH",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "lunch", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S1A.mp3") },
        { label: "Audio 2", say: "lanch", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! LUNCH has the relaxed /ʌ/.",
      wrong: "Listen again: Audio 1 is LUNCH, said the right way. Audio 2 sounds different.",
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
        "Encontre as vogais longas e curtas da frase antes de falar.",
        "Confira a boca de cada vogal.",
        "Fale devagar, depois na velocidade normal.",
      ],
      tip: "One, love, money, cousin, blood: escritas diferentes, mesmo som /ʌ/.",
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
        { text: "L[U]NCH", pt: "Almoço", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S3A.mp3") },
        { text: "L[U]CK", pt: "Sorte", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S3B.mp3") },
        { text: "C[OU]SIN", pt: "Primo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S3C.mp3") },
        { text: "BL[OO]D", pt: "Sangue", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S3D.mp3") },
        { text: "[O]NE", pt: "Um", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "ah",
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
        ["BUG", "BAG"],
        ["RUN", "RAN"],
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
        { text: "Let’s have l[u]nch at [o]ne.", pt: "Vamos almoçar à uma.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S5A.mp3") },
        { text: "Good l[u]ck!", pt: "Boa sorte!", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S5B.mp3") },
        { text: "My c[ou]sin l[o]ves the s[u]n.", pt: "Meu primo ama o sol.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron54S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "ah",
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

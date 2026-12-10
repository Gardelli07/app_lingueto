import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 11) · Cat or Cut? (Pairs) /æ/ x /ʌ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron53S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/æ/ x /ʌ/ · Lesson 11";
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
      word: "R[U]N",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "run", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S1A.mp3") },
        { label: "Audio 2", say: "ran", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! RUN has /ʌ/. RAN has /æ/.",
      wrong: "Listen again: Audio 1 is RUN, said the right way. Audio 2 sounds different.",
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
        "Ouça a abertura: bem aberta (/æ/) ou meio aberta (/ʌ/).",
        "O /ʌ/ é rápido e relaxado.",
        "Uma vogal errada muda a palavra: run e ran.",
      ],
      tip: "Escrito com U ou O (but, much, money, mother), o som costuma ser /ʌ/.",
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
        { text: "R[U]N", pt: "Correr", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S3A.mp3") },
        { text: "M[O]NEY", pt: "Dinheiro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S3B.mp3") },
        { text: "M[O]THER", pt: "Mãe", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S3C.mp3") },
        { text: "F[U]N", pt: "Diversão", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S3D.mp3") },
        { text: "B[U]T", pt: "Mas", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S3E.mp3") },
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
        ["RUN", "RAN"],
        ["HUT", "HAT"],
        ["MUCH", "MATCH"],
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
        { text: "I h[a]ve no m[o]ney.", pt: "Eu não tenho dinheiro.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S5A.mp3") },
        { text: "R[u]n, it’s f[u]n!", pt: "Corra, é divertido!", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S5B.mp3") },
        { text: "My m[o]ther is [a]t home.", pt: "Minha mãe está em casa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron53S5C.mp3") },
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

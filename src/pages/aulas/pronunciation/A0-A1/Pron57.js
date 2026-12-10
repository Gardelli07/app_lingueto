import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 15) · Walk or Work? (Sentences) /ɔ/ x /ɝ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron57S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɔ/ x /ɝ/ · Lesson 15";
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
      word: "T[A]LK",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "talk", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S1A.mp3") },
        { label: "Audio 2", say: "tork", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! TALK has an open “ó” and a silent L.",
      wrong: "Listen again: Audio 1 is TALK, said the right way. Audio 2 sounds different.",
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
        "Encontre as vogais longas e curtas da frase antes de falar.",
        "Confira a boca de cada vogal.",
        "Fale devagar, depois na velocidade normal.",
      ],
      tip: "Walk, talk, tall, ball: “ó”. Work, word, learn, third: R americano.",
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
        { text: "T[A]LL", pt: "Alto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S3A.mp3") },
        { text: "B[A]LL", pt: "Bola", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S3B.mp3") },
        { text: "L[EAR]N", pt: "Aprender", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S3C.mp3") },
        { text: "TH[IR]D", pt: "Terceiro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S3D.mp3") },
        { text: "W[OR]KER", pt: "Trabalhador", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S3E.mp3") },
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
        ["WORM", "WARM"],
        ["WORKER", "WALKER"],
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
        { text: "The t[a]ll w[or]ker is t[a]lking.", pt: "O trabalhador alto está falando.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S5A.mp3") },
        { text: "I l[ear]n a lot at w[or]k.", pt: "Eu aprendo muito no trabalho.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S5B.mp3") },
        { text: "It’s my th[ir]d b[a]ll.", pt: "É a minha terceira bola.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron57S5C.mp3") },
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

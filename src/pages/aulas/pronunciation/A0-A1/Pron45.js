import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 3) · Ship or Sheep? (Sentences) /ɪ/ x /iː/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron45S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɪ/ x /iː/ · Lesson 3";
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
      word: "CH[EA]P",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "cheap", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S1A.mp3") },
        { label: "Audio 2", say: "chip", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! CHEAP (barato) is long. CHIP is short.",
      wrong: "Listen again: Audio 1 is CHEAP, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "iy-ih",
      caption: "A boca de frente nos dois sons: /ɪ/ x /iː/",
      steps: [
        "Encontre as vogais longas e curtas da frase antes de falar.",
        "Confira a boca de cada vogal.",
        "Fale devagar, depois na velocidade normal.",
      ],
      tip: "Palavras com EE e EA quase sempre têm o som longo: see, tea, green, cheap.",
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
        { text: "SL[EE]P", pt: "Dormir", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S3A.mp3") },
        { text: "K[I]TCHEN", pt: "Cozinha", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S3B.mp3") },
        { text: "CH[EA]P", pt: "Barato", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S3C.mp3") },
        { text: "GR[EE]N", pt: "Verde", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S3D.mp3") },
        { text: "B[I]G", pt: "Grande", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "iy,ih",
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
        ["CHEAP", "CHIP"],
        ["SEEK", "SICK"],
        ["WHEEL", "WILL"],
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
        { text: "Th[e]se shoes are ch[ea]p.", pt: "Estes sapatos são baratos.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S5A.mp3") },
        { text: "The k[i]tchen [i]s b[i]g.", pt: "A cozinha é grande.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S5B.mp3") },
        { text: "I n[ee]d to sl[ee]p.", pt: "Eu preciso dormir.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron45S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "iy,ih",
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

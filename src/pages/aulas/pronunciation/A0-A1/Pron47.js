import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 5) · Full or Fool? (Pairs) /ʊ/ x /uː/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron47S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ʊ/ x /uː/ · Lesson 5";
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
      word: "P[U]LL",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "pull", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S1A.mp3") },
        { label: "Audio 2", say: "pool", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! PULL (puxar) is short. POOL (piscina) is long.",
      wrong: "Listen again: Audio 1 is PULL, said the right way. Audio 2 sounds different.",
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
        "Ouça o tamanho do U: curto ou longo.",
        "Curto: lábios relaxados. Longo: biquinho.",
        "Uma vogal errada muda a palavra: pull e pool.",
      ],
      tip: "Treine com as mãos: abra devagar no som longo (pool) e feche rápido no curto (pull).",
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
        { text: "P[U]LL", pt: "Puxar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S3A.mp3") },
        { text: "P[OO]L", pt: "Piscina", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S3B.mp3") },
        { text: "C[OO]K", pt: "Cozinhar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S3C.mp3") },
        { text: "F[OO]T", pt: "Pé", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S3D.mp3") },
        { text: "BL[UE]", pt: "Azul", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S3E.mp3") },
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
        ["PULL", "POOL"],
        ["FULL", "FOOL"],
        ["LOOK", "LUKE"],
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
        { text: "P[u]ll the door.", pt: "Puxe a porta.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S5A.mp3") },
        { text: "Let’s swim in the p[oo]l.", pt: "Vamos nadar na piscina.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S5B.mp3") },
        { text: "My f[oo]t hurts.", pt: "Meu pé dói.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron47S5C.mp3") },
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

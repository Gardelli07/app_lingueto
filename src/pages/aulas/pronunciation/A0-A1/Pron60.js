import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 18) · Hot or Home? (Sentences) /ɑ/ x /oʊ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron60S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɑ/ x /oʊ/ · Lesson 18";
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
      word: "R[OA]D",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "road", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S1A.mp3") },
        { label: "Audio 2", say: "rod", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! ROAD has “ôu”.",
      wrong: "Listen again: Audio 1 is ROAD, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "aa-ow",
      caption: "A boca de frente nos dois sons: /ɑ/ x /oʊ/",
      steps: [
        "Encontre as vogais longas e curtas da frase antes de falar.",
        "Confira a boca de cada vogal.",
        "Fale devagar, depois na velocidade normal.",
      ],
      tip: "Cold, old, road, phone: “ôu”. Job, shop, stop: “á”.",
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
        { text: "C[O]LD", pt: "Frio", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S3A.mp3") },
        { text: "[O]LD", pt: "Velho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S3B.mp3") },
        { text: "J[O]B", pt: "Emprego", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S3C.mp3") },
        { text: "SH[O]P", pt: "Loja", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S3D.mp3") },
        { text: "R[OA]D", pt: "Estrada", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "ow,aa",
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
        ["ROAD", "ROD"],
        ["GOT", "GOAT"],
        ["COST", "COAST"],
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
        { text: "St[o]p! D[o]n’t g[o] h[o]me yet.", pt: "Pare! Não vá para casa ainda.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S5A.mp3") },
        { text: "My ph[o]ne is n[o]t at h[o]me.", pt: "Meu celular não está em casa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S5B.mp3") },
        { text: "The sh[o]p is [o]n this r[oa]d.", pt: "A loja fica nesta estrada.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron60S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "ow,aa",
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

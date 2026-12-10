import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 16) · Hot or Home? (Learn) /ɑ/ x /oʊ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron58S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɑ/ x /oʊ/ · Lesson 16";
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
      word: "C[OA]ST",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "coast", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S1A.mp3") },
        { label: "Audio 2", say: "cost", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! COAST (costa) has “ôu”. COST (custo) has an open “á”.",
      wrong: "Listen again: Audio 1 is COAST, said the right way. Audio 2 sounds different.",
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
        "/ɑ/ (hot): boca bem aberta, um “á” aberto.",
        "/oʊ/ (home): começa em “ô” e fecha em “u”.",
        "No inglês americano, o O de hot soa quase “hát”.",
      ],
      tip: "Hot, stop e doctor: “á”. Go, home e phone: “ôu”.",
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
        { text: "H[O]T", pt: "Quente", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S3A.mp3") },
        { text: "H[O]ME", pt: "Casa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S3B.mp3") },
        { text: "ST[O]P", pt: "Parar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S3C.mp3") },
        { text: "PH[O]NE", pt: "Telefone", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S3D.mp3") },
        { text: "G[O]", pt: "Ir", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S3E.mp3") },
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
        ["COAST", "COST"],
        ["NOTE", "NOT"],
        ["GOAT", "GOT"],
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
        { text: "St[o]p! It’s h[o]t.", pt: "Pare! Está quente.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S5A.mp3") },
        { text: "G[o] h[o]me.", pt: "Vá para casa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S5B.mp3") },
        { text: "Where is my ph[o]ne?", pt: "Onde está meu celular?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron58S5C.mp3") },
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

import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 4) · Full or Fool? (Learn) /ʊ/ x /uː/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron46S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ʊ/ x /uː/ · Lesson 4";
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
      word: "F[OO]L",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "fool", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S1A.mp3") },
        { label: "Audio 2", say: "full", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! FOOL (bobo) has a long OO. FULL (cheio) is short.",
      wrong: "Listen again: Audio 1 is FOOL, said the right way. Audio 2 sounds different.",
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
        "/uː/ (fool): lábios bem arredondados, som longo “uuu”.",
        "/ʊ/ (full): lábios menos arredondados, som curto e relaxado.",
        "Não fale os dois do mesmo jeito: a vogal muda a palavra.",
      ],
      tip: "BOOK, GOOD e LOOK têm OO, mas o som é curto! FOOD, MOON e SCHOOL têm o som longo.",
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
        { text: "F[OO]D", pt: "Comida", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S3A.mp3") },
        { text: "B[OO]K", pt: "Livro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S3B.mp3") },
        { text: "M[OO]N", pt: "Lua", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S3C.mp3") },
        { text: "G[OO]D", pt: "Bom", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S3D.mp3") },
        { text: "SCH[OO]L", pt: "Escola", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "uw,uh",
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
        ["FOOL", "FULL"],
        ["POOL", "PULL"],
        ["LUKE", "LOOK"],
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
        { text: "The f[oo]d is g[oo]d.", pt: "A comida é boa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S5A.mp3") },
        { text: "L[oo]k at the m[oo]n!", pt: "Olha a lua!", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S5B.mp3") },
        { text: "I go to sch[oo]l.", pt: "Eu vou para a escola.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron46S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "uw,uh",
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

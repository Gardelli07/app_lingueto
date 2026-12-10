import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 8) · Bed or Bad? (Pairs) /e/ x /æ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron50S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/e/ x /æ/ · Lesson 8";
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
      word: "S[A]D",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "sad", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S1A.mp3") },
        { label: "Audio 2", say: "said", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! SAD (triste) has the open /æ/. SAID (disse) has /e/.",
      wrong: "Listen again: Audio 1 is SAD, said the right way. Audio 2 sounds different.",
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
        "Ouça a abertura da boca: média ou bem aberta.",
        "/e/: “é”. /æ/: “é” com a boca de “a”.",
        "Uma vogal errada muda a palavra: said e sad.",
      ],
      tip: "Olhe no espelho: no /æ/ dá para ver a mandíbula descer.",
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
        { text: "S[A]D", pt: "Triste", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S3A.mp3") },
        { text: "S[AI]D", pt: "Disse", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S3B.mp3") },
        { text: "S[A]ND", pt: "Areia", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S3C.mp3") },
        { text: "S[E]ND", pt: "Enviar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S3D.mp3") },
        { text: "B[A]G", pt: "Bolsa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S3E.mp3") },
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
        ["SAD", "SAID"],
        ["SAND", "SEND"],
        ["BAG", "BEG"],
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
        { text: "Why are you s[a]d?", pt: "Por que você está triste?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S5A.mp3") },
        { text: "S[e]nd me a m[e]ssage.", pt: "Me mande uma mensagem.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S5B.mp3") },
        { text: "My b[a]g is bl[a]ck.", pt: "Minha bolsa é preta.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron50S5C.mp3") },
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

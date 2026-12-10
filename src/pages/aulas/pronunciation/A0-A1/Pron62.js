import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 20) · Mixed Vowels 2.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron62S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "Vowels · Lesson 20";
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
      word: "F[U]LL",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "full", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S1A.mp3") },
        { label: "Audio 2", say: "fool", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! FULL is short. The second one is FOOL.",
      wrong: "Listen again: Audio 1 is FULL, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: null,
      steps: [
        "Ouça cada vogal com atenção.",
        "Longa ou curta? Aberta ou fechada?",
        "Confira no espelho a boca de cada som.",
      ],
      tip: "Se errar um par, volte na aula daquela vogal e treine de novo.",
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
        { text: "SH[I]P", pt: "Navio", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S3A.mp3") },
        { text: "F[U]LL", pt: "Cheio", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S3B.mp3") },
        { text: "B[E]D", pt: "Cama", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S3C.mp3") },
        { text: "C[U]T", pt: "Cortar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S3D.mp3") },
        { text: "H[O]ME", pt: "Casa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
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
        ["LIVE", "LEAVE"],
        ["FULL", "FOOL"],
        ["MEN", "MAN"],
        ["HUT", "HAT"],
        ["NOTE", "NOT"],
        ["BURN", "BORN"],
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
        { text: "I f[ee]l g[oo]d [a]t h[o]me.", pt: "Eu me sinto bem em casa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S5A.mp3") },
        { text: "The b[u]s [i]s f[u]ll.", pt: "O ônibus está cheio.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S5B.mp3") },
        { text: "D[o]n’t l[ea]ve your b[a]g [o]n the b[u]s.", pt: "Não deixe sua bolsa no ônibus.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron62S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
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

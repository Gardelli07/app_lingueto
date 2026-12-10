import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 7) · Bed or Bad? (Learn) /e/ x /æ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron49S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/e/ x /æ/ · Lesson 7";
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
      word: "B[A]D",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "bad", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S1A.mp3") },
        { label: "Audio 2", say: "bed", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! BAD has the open /æ/. The second one sounds like BED.",
      wrong: "Listen again: Audio 1 is BAD, said the right way. Audio 2 sounds different.",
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
        "/e/ (bed): boca média, como o “é” de “pé”.",
        "/æ/ (bad): boca bem aberta, mandíbula para baixo.",
        "Não fale os dois do mesmo jeito: a vogal muda a palavra.",
      ],
      tip: "Para o /æ/, abra a boca como se fosse dizer “a”, mas diga “é”.",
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
        { text: "B[A]D", pt: "Ruim", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S3A.mp3") },
        { text: "B[E]D", pt: "Cama", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S3B.mp3") },
        { text: "M[A]N", pt: "Homem", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S3C.mp3") },
        { text: "M[E]N", pt: "Homens", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S3D.mp3") },
        { text: "P[E]N", pt: "Caneta", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S3E.mp3") },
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
        ["BAD", "BED"],
        ["MAN", "MEN"],
        ["PAN", "PEN"],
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
        { text: "My b[e]d is not b[a]d.", pt: "Minha cama não é ruim.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S5A.mp3") },
        { text: "One m[a]n, two m[e]n.", pt: "Um homem, dois homens.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S5B.mp3") },
        { text: "I need a p[e]n.", pt: "Eu preciso de uma caneta.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron49S5C.mp3") },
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

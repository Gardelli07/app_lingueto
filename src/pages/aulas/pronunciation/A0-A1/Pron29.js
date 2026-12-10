import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 3) · R or H? (Pairs) /r/ x /h/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron29S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ x /h/ · Lesson 3";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["!th", "!sh", "!ch", "!wh", "!gh", "!ph", "r", "h"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "RAT",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "rat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S1A.mp3") },
        { label: "Audio 2", say: "hat", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! RAT (rato) and HAT (chapéu) are different words. If you say RAT with the R of “rato”, people hear HAT!",
      wrong: "Listen again: Audio 1 is RAT, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "r",
      caption: "Vista lateral da boca ao produzir o R americano /r/",
      steps: [
        "H: boca aberta, só ar saindo da garganta.",
        "R: ponta da língua levantada para trás, garganta vibrando.",
        "Se está escrito R, nunca use o som de H.",
      ],
      tip: "O R de “rato” em português é o H do inglês. Por isso “rat” vira “hat” e “red” vira “head”.",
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
        { text: "RAT", pt: "Rato", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S3A.mp3") },
        { text: "HAT", pt: "Chapéu", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S3B.mp3") },
        { text: "ROPE", pt: "Corda", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S3C.mp3") },
        { text: "HOPE", pt: "Esperança", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S3D.mp3") },
        { text: "ROAD", pt: "Estrada", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O R ficou com a língua levantada, sem virar H e sem bater?",
      foco: "r,hh",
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
        ["RED", "HEAD"],
        ["RAT", "HAT"],
        ["ROPE", "HOPE"],
      ],
      right: "Great! You heard the American R!",
      wrong: "Not quite! Listen again: for the R, the tongue goes up and back without touching.",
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
        { text: "The rat is under the hat.", pt: "O rato está debaixo do chapéu.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S5A.mp3") },
        { text: "I hope it doesn’t rain.", pt: "Espero que não chova.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S5B.mp3") },
        { text: "Rob has a red hat.", pt: "O Rob tem um chapéu vermelho.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron29S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada R da frase. Depois repita na velocidade normal.",
      foco: "r,hh",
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

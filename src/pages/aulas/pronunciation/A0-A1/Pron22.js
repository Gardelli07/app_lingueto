import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 8) · D at the End /d/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron22S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/d/ · Lesson 8";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["d"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "BED",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "bedgee", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S1A.mp3") },
        { label: "Audio 2", say: "bed", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! BED ends with a short D. Don't add “dji” at the end.",
      wrong: "Listen again: Audio 2 is BED, said the right way. Audio 1 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "d",
      caption: "Vista lateral da boca ao produzir /d/",
      steps: [
        "Termine a palavra com a língua encostada atrás dos dentes.",
        "A garganta vibra, mas o som é curto.",
        "Não coloque “dji” nem “i” depois do D.",
      ],
      tip: "Diga “bed” e pare. Se escapou um “i” no final, repita até sair só o D.",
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
        { text: "BED", pt: "Cama", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S3A.mp3") },
        { text: "GOOD", pt: "Bom", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S3B.mp3") },
        { text: "RED", pt: "Vermelho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S3C.mp3") },
        { text: "FOOD", pt: "Comida", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S3D.mp3") },
        { text: "BAD", pt: "Ruim", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O T e o D ficaram limpos, sem virar “tch” ou “dj”?",
      foco: "d",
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
        ["BAD", "BADGE"],
        ["WADE", "WAGE"],
        ["RID", "RIDGE"],
      ],
      right: "Great! You heard the clean T and D!",
      wrong: "Not quite! Listen again and keep the tip of your tongue behind your top teeth.",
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
        { text: "Go to bed.", pt: "Vá para a cama.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S5A.mp3") },
        { text: "The food is good.", pt: "A comida está boa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S5B.mp3") },
        { text: "My car is red.", pt: "Meu carro é vermelho.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron22S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada T e D da frase. Depois repita na velocidade normal.",
      foco: "d",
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

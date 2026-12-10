import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 9) · T or CH? /t/ x /tʃ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron23S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/t/ x /tʃ/ · Lesson 9";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["!th", "ch", "t"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "TIP",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "tip", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S1A.mp3") },
        { label: "Audio 2", say: "chip", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! TIP (gorjeta) and CHIP are different words. Brazilians often say CHIP when they mean TIP.",
      wrong: "Listen again: Audio 1 is TIP, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "t",
      caption: "Vista lateral da boca ao produzir /t/ e /d/",
      steps: [
        "T: ponta da língua atrás dos dentes, estalo curto.",
        "CH: língua mais para trás e lábios um pouco arredondados.",
        "Em inglês, só escreva “tch” com a boca quando a palavra tem CH.",
      ],
      tip: "Regra simples: se está escrito T, o som é T. Se está escrito CH, aí sim é “tch”.",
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
        { text: "TIP", pt: "Gorjeta, dica", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S3A.mp3") },
        { text: "CHIP", pt: "Batata chips, chip", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S3B.mp3") },
        { text: "TEN", pt: "Dez", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S3C.mp3") },
        { text: "CHEESE", pt: "Queijo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S3D.mp3") },
        { text: "TOUCH", pt: "Tocar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O T e o D ficaram limpos, sem virar “tch” ou “dj”?",
      foco: "t,ch",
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
        ["TIP", "CHIP"],
        ["TEASE", "CHEESE"],
        ["TEST", "CHEST"],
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
        { text: "The teacher eats chips.", pt: "O professor come batata chips.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S5A.mp3") },
        { text: "Put the cheese on the table.", pt: "Coloque o queijo na mesa.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S5B.mp3") },
        { text: "Check the ticket.", pt: "Confira o ingresso.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron23S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada T e D da frase. Depois repita na velocidade normal.",
      foco: "t,ch",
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

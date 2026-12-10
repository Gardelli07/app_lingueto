import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · T and D (Set 2, aula 10) · D or J? /d/ x /dʒ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron24S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/d/ x /dʒ/ · Lesson 10";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["d", "j"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "DAY",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "day", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S1A.mp3") },
        { label: "Audio 2", say: "jay", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! DAY (dia) has D. JAY (um nome) has J.",
      wrong: "Listen again: Audio 1 is DAY, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "d",
      caption: "Vista lateral da boca ao produzir /t/ e /d/",
      steps: [
        "D: ponta da língua atrás dos dentes, som curto.",
        "J: língua mais para trás e lábios um pouco arredondados.",
        "Se está escrito D, o som é D, mesmo antes de I.",
      ],
      tip: "“Dia” em português tem som de J. Em inglês, “day”, “did” e “deep” nunca têm esse som.",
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
        { text: "DAY", pt: "Dia", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S3A.mp3") },
        { text: "JUICE", pt: "Suco", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S3B.mp3") },
        { text: "JEANS", pt: "Calça jeans", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S3C.mp3") },
        { text: "DEEP", pt: "Fundo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S3D.mp3") },
        { text: "JOB", pt: "Emprego", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O T e o D ficaram limpos, sem virar “tch” ou “dj”?",
      foco: "d,jh",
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
        ["DAY", "JAY"],
        ["DEEP", "JEEP"],
        ["DEAN", "JEAN"],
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
        { text: "I drink juice every day.", pt: "Eu tomo suco todo dia.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S5A.mp3") },
        { text: "He got a new job.", pt: "Ele conseguiu um emprego novo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S5B.mp3") },
        { text: "Do you like these jeans?", pt: "Você gosta desta calça jeans?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron24S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada T e D da frase. Depois repita na velocidade normal.",
      foco: "d,jh",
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

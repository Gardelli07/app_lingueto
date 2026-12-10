import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 1) · Meet the American R /r/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron27S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ · Lesson 1";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["r"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "RED",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "red", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S1A.mp3") },
        { label: "Audio 2", say: "head", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! The first one is RED with the American R. The second one sounds like HEAD: that's the R of “rato”.",
      wrong: "Listen again: Audio 1 is RED, said the right way. Audio 2 sounds different.",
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
        "Levante a ponta da língua e puxe para trás, sem encostar no céu da boca.",
        "Arredonde um pouco os lábios.",
        "Faça a garganta vibrar: “rrr”, sem raspar a garganta.",
      ],
      tip: "Não é o R de “rato” (da garganta) nem o R de “caro” (que bate). Pense no R caipira de “porta”: é bem parecido com o R americano!",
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
        { text: "RED", pt: "Vermelho", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S3A.mp3") },
        { text: "RIGHT", pt: "Certo, direita", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S3B.mp3") },
        { text: "READY", pt: "Pronto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S3C.mp3") },
        { text: "CAR", pt: "Carro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S3D.mp3") },
        { text: "VERY", pt: "Muito", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O R ficou com a língua levantada, sem virar H e sem bater?",
      foco: "r",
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
        ["RIGHT", "LIGHT"],
        ["ROAD", "LOAD"],
        ["RICE", "LICE"],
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
        { text: "Red is my favorite color.", pt: "Vermelho é minha cor favorita.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S5A.mp3") },
        { text: "You’re right.", pt: "Você está certo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S5B.mp3") },
        { text: "Are you ready?", pt: "Você está pronto?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron27S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada R da frase. Depois repita na velocidade normal.",
      foco: "r",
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

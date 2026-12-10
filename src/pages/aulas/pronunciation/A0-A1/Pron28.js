import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 2) · R at the Start /r/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron28S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ · Lesson 2";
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
      word: "RUN",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "hun", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S1A.mp3") },
        { label: "Audio 2", say: "run", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The second one is RUN. The first one used the R of “rato”, which sounds like an H.",
      wrong: "Listen again: Audio 2 is RUN, said the right way. Audio 1 sounds different.",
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
      tip: "No começo da palavra, faça o “rrr” caipira primeiro e só depois solte a vogal: “rrr-un”.",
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
        { text: "RUN", pt: "Correr", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S3A.mp3") },
        { text: "ROOM", pt: "Quarto, sala", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S3B.mp3") },
        { text: "RICE", pt: "Arroz", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S3C.mp3") },
        { text: "RAIN", pt: "Chuva", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S3D.mp3") },
        { text: "ROAD", pt: "Estrada", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S3E.mp3") },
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
        ["ROCK", "LOCK"],
        ["WRONG", "LONG"],
        ["ROAD", "LOAD"],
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
        { text: "It’s raining.", pt: "Está chovendo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S5A.mp3") },
        { text: "Run to your room!", pt: "Corra para o seu quarto!", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S5B.mp3") },
        { text: "I like rice.", pt: "Eu gosto de arroz.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron28S5C.mp3") },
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

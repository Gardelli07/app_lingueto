import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 8) · R at the End /r/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron34S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ · Lesson 8";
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
      word: "CAR",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "car", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S1A.mp3") },
        { label: "Audio 2", say: "cah", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! In American English the R at the end is pronounced: CAR, not “cah”.",
      wrong: "Listen again: Audio 1 is CAR, said the right way. Audio 2 sounds different.",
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
        "Diga a vogal normalmente.",
        "No final, levante a língua para trás.",
        "Segure o “rrr” até o fim da palavra.",
      ],
      tip: "O R final americano é o R caipira de “porta” e “amor”. Não engula o R e não troque por H.",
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
        { text: "CAR", pt: "Carro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S3A.mp3") },
        { text: "DOOR", pt: "Porta", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S3B.mp3") },
        { text: "FOUR", pt: "Quatro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S3C.mp3") },
        { text: "HAIR", pt: "Cabelo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S3D.mp3") },
        { text: "BEER", pt: "Cerveja", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S3E.mp3") },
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
        ["CART", "CAT"],
        ["DOOR", "DOUGH"],
        ["FOUR", "FOE"],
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
        { text: "Close the door.", pt: "Feche a porta.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S5A.mp3") },
        { text: "My car is far.", pt: "Meu carro está longe.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S5B.mp3") },
        { text: "I have four brothers.", pt: "Eu tenho quatro irmãos.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron34S5C.mp3") },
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

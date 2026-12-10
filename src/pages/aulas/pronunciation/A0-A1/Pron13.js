import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 13) · TH Speed Round.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron13S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ + /ð/ · Lesson 13";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THROUGH",
      audios: [
        { label: "Audio 1", say: "through", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S1A.mp3") },
        { label: "Audio 2", say: "true", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The first one is THROUGH (através), with TH and R. The second one is TRUE (verdadeiro), with T and R.",
      wrong: "Listen again: the first one is THROUGH, with the tongue between the teeth. The second one is TRUE.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "th",
      caption: "Vista lateral da boca: /θ/ e /ð/ usam a mesma posição da língua",
      steps: [
        "Língua entre os dentes.",
        "Só ar para /θ/, ar e vibração para /ð/.",
        "Agora mais rápido, sem perder o TH.",
      ],
      tip: "Velocidade vem depois da precisão. Se o TH virar T, F ou D, volte um pouco a velocidade e tente de novo.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THROUGH", pt: "Através", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S3A.mp3") },
        { text: "THROW", pt: "Jogar, arremessar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S3B.mp3") },
        { text: "THURSDAY", pt: "Quinta-feira", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S3C.mp3") },
        { text: "WEATHER", pt: "Clima, tempo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S3D.mp3") },
        { text: "TOGETHER", pt: "Juntos", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. Tente falar cada palavra mais rápido, sem perder o TH.",
      foco: "th,dh",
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
        ["THIN", "TIN"],
        ["THEY", "DAY"],
        ["THREE", "FREE"],
        ["THOSE", "DOZE"],
        ["THANK", "TANK"],
      ],
      right: "Great! You identified the TH sound!",
      wrong: "Not quite! Listen again and focus on the position of your tongue.",
    },
  },
  {
    component: "Exercise38",
    activity: {
      stage: 5,
      lessonTag: LESSON_TAG,
      title: "Time to use it in real sentences!",
      items: [
        { text: "Thirty-three thirsty men.", pt: "Trinta e três homens com sede.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S5A.mp3") },
        { text: "This, that, these and those.", pt: "Este, aquele, estes e aqueles.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S5B.mp3") },
        { text: "I think we can go together on Thursday.", pt: "Acho que podemos ir juntos na quinta.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron13S5C.mp3") },
      ],
      tip: "Primeiro devagar, depois cada vez mais rápido. O TH não pode sumir.",
      foco: "th,dh",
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

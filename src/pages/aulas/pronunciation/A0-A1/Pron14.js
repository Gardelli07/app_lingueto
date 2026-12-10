import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 14) · TH Review Test.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron14S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ + /ð/ · Lesson 14";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THOSE",
      audios: [
        { label: "Audio 1", say: "doze", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S1A.mp3") },
        { label: "Audio 2", say: "those", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! The second one is THOSE, with the voiced TH. The first one is DOZE, with a D.",
      wrong: "Listen again: the second one is THOSE, with the tongue between the teeth. The first one is DOZE.",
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
        "/θ/: língua entre os dentes, só ar (think, three, thank).",
        "/ð/: língua entre os dentes, ar e vibração (the, this, they).",
        "Nunca troque por T, F, D, S ou Z.",
      ],
      tip: "Revisão final: mão na garganta para conferir a vibração e espelho para conferir a língua.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THREE", pt: "Três", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S3A.mp3") },
        { text: "THIS", pt: "Isto, este", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S3B.mp3") },
        { text: "THANK", pt: "Agradecer", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S3C.mp3") },
        { text: "THEY", pt: "Eles, elas", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S3D.mp3") },
        { text: "BIRTHDAY", pt: "Aniversário", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. Confira os dois TH: só ar e com vibração.",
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
        ["THREE", "TREE"],
        ["THEN", "DEN"],
        ["THOUGHT", "FOUGHT"],
        ["THICK", "TICK"],
        ["THOSE", "DOZE"],
        ["THIRST", "FIRST"],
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
        { text: "Thank you for the birthday cake.", pt: "Obrigado pelo bolo de aniversário.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S5A.mp3") },
        { text: "They think this is the right path.", pt: "Eles acham que este é o caminho certo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S5B.mp3") },
        { text: "Thirty-three of them are there.", pt: "Trinta e três deles estão lá.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron14S5C.mp3") },
      ],
      tip: "Última frase do módulo: grave, ouça e envie para a comunidade!",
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

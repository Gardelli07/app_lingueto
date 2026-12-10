import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 3) · Both TH Sounds /θ/ + /ð/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron03S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ + /ð/ · Lesson 3";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THIS",
      audios: [
        { label: "Audio 1", say: "this", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S1A.mp3") },
        { label: "Audio 2", say: "dis", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The first one is THIS with the voiced TH. The second one sounds like a D.",
      wrong: "Listen again: the first one has the TH, with the tongue between the teeth. The second one is a D.",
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
        "A língua fica na mesma posição nos dois sons: entre os dentes.",
        "/θ/ (think): só ar, a garganta fica parada.",
        "/ð/ (this): ar e vibração na garganta.",
      ],
      tip: "Mão na garganta: diga “think” e depois “this”. Só um deles vibra. Se você sentiu a diferença, já entendeu os dois TH!",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THINK", pt: "Pensar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S3A.mp3") },
        { text: "THIS", pt: "Isto, este", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S3B.mp3") },
        { text: "THREE", pt: "Três", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S3C.mp3") },
        { text: "THEY", pt: "Eles, elas", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S3D.mp3") },
        { text: "BIRTHDAY", pt: "Aniversário", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. Think e three: só ar. This e they: garganta vibrando.",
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
        ["THANK", "TANK"],
        ["THEY", "DAY"],
        ["THOUGHT", "FOUGHT"],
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
        { text: "I think this is mine.", pt: "Eu acho que isto é meu.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S5A.mp3") },
        { text: "Thank you, mother.", pt: "Obrigado, mãe.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S5B.mp3") },
        { text: "They have three brothers.", pt: "Eles têm três irmãos.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron03S5C.mp3") },
      ],
      tip: "Antes de falar, descubra qual TH é cada um: só ar ou com vibração.",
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

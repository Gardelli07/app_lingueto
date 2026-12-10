import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 7) · They, Them, There, Their.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron07S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ð/ · Lesson 7";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THEY",
      audios: [
        { label: "Audio 1", say: "day", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S1A.mp3") },
        { label: "Audio 2", say: "they", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Yes! The second one is THEY (eles). The first one is DAY (dia).",
      wrong: "Listen again: the second one is THEY, with the tongue between the teeth. The first one is DAY.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "dh",
      caption: "Vista lateral da boca ao produzir /ð/ (mesma posição do /θ/, com a garganta vibrando)",
      steps: [
        "No D, a língua toca atrás dos dentes de cima.",
        "No TH, a ponta da língua sai entre os dentes.",
        "Nos dois a garganta vibra: só muda o lugar da língua.",
      ],
      tip: "Diga “day” e “they” na frente do espelho. Em “they” você tem que ver a pontinha da língua.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THEY", pt: "Eles, elas", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S3A.mp3") },
        { text: "THEM", pt: "Eles, os, as", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S3B.mp3") },
        { text: "THERE", pt: "Lá, ali", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S3C.mp3") },
        { text: "THEIR", pt: "Deles, delas", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S3D.mp3") },
        { text: "THEN", pt: "Então, depois", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. Use um espelho: a ponta da língua tem que aparecer.",
      foco: "dh",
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
        ["THEY", "DAY"],
        ["THEN", "DEN"],
        ["THERE", "DARE"],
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
        { text: "They are over there.", pt: "Eles estão ali.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S5A.mp3") },
        { text: "I called them yesterday.", pt: "Eu liguei para eles ontem.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S5B.mp3") },
        { text: "Their house is very big.", pt: "A casa deles é muito grande.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron07S5C.mp3") },
      ],
      tip: "They, them, there e their: todas com a garganta vibrando e a língua entre os dentes.",
      foco: "dh",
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

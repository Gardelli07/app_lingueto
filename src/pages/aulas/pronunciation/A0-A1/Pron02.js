import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 2) · The Voiced TH /ð/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron02S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ð/ · Lesson 2";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THE",
      audios: [
        { label: "Audio 1", say: "the", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S1A.mp3") },
        { label: "Audio 2", say: "duh", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! The first one is the voiced TH. The second one is a D, a common mistake for Brazilians.",
      wrong: "Listen again: the first one is the voiced TH. The second one sounds like a D.",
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
        "Coloque a ponta da língua levemente entre os dentes.",
        "Solte o ar e faça a garganta vibrar.",
        "Não transforme o som em D ou Z.",
      ],
      tip: "Coloque a mão na garganta e faça o som /ð/ (“dhhh”). Agora a garganta TEM que vibrar. Se vibrar, parabéns: é assim mesmo!",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THE", pt: "O, a", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S3A.mp3") },
        { text: "THIS", pt: "Isto, este", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S3B.mp3") },
        { text: "THAT", pt: "Aquilo, aquele", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S3C.mp3") },
        { text: "MOTHER", pt: "Mãe", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S3D.mp3") },
        { text: "BROTHER", pt: "Irmão", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. No /ð/ a garganta vibra: confira com a mão no pescoço.",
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
        ["THOSE", "DOZE"],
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
        { text: "This is my brother.", pt: "Este é meu irmão.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S5A.mp3") },
        { text: "They live there.", pt: "Eles moram lá.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S5B.mp3") },
        { text: "The weather is nice today.", pt: "O tempo está bom hoje.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron02S5C.mp3") },
      ],
      tip: "Em this, they e the a garganta vibra. Não deixe virar D.",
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

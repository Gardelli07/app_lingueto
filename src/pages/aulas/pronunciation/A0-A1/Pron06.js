import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 6) · This, That, These, Those.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron06S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ð/ · Lesson 6";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THESE",
      audios: [
        { label: "Audio 1", say: "these", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S1A.mp3") },
        { label: "Audio 2", say: "dese", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! THESE has the voiced TH. “Dese”, with a D, is the classic mistake.",
      wrong: "Listen again: the first one has the voiced TH. The second one starts with a D.",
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
      tip: "Em this, that, these e those a garganta vibra. Diga bem devagar: “dhhh-is”, “dhhh-at”. Depois acelere.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THIS", pt: "Isto, este", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S3A.mp3") },
        { text: "THAT", pt: "Aquilo, aquele", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S3B.mp3") },
        { text: "THESE", pt: "Estes, estas", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S3C.mp3") },
        { text: "THOSE", pt: "Aqueles, aquelas", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S3D.mp3") },
        { text: "THAN", pt: "Do que", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A língua apareceu e a garganta vibrou?",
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
        ["THOSE", "DOZE"],
        ["THOUGH", "DOUGH"],
        ["THAN", "DAN"],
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
        { text: "This is my phone.", pt: "Este é o meu celular.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S5A.mp3") },
        { text: "Those shoes are new.", pt: "Aqueles sapatos são novos.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S5B.mp3") },
        { text: "I like these more than those.", pt: "Eu gosto mais destes do que daqueles.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron06S5C.mp3") },
      ],
      tip: "This, that, these e those aparecem em quase toda frase. Treine até sair natural.",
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

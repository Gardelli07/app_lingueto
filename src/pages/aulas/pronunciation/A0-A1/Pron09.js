import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 9) · TH or T? (Sentences).
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron09S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ · Lesson 9";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THOUGHT",
      audios: [
        { label: "Audio 1", say: "taught", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S1A.mp3") },
        { label: "Audio 2", say: "thought", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! The second one is THOUGHT (pensei). The first one is TAUGHT (ensinei).",
      wrong: "Listen again: the second one is THOUGHT, with the TH. The first one is TAUGHT, with a T.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "th",
      caption: "Vista lateral da boca ao produzir /θ/",
      steps: [
        "Língua entre os dentes para o TH.",
        "Língua atrás dos dentes para o T.",
        "Em frases, não deixe o TH virar T por causa da pressa.",
      ],
      tip: "Leia a frase bem devagar primeiro, marcando cada TH com a língua para fora. Depois repita na velocidade normal.",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THANK", pt: "Agradecer", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S3A.mp3") },
        { text: "TANK", pt: "Tanque", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S3B.mp3") },
        { text: "THOUGHT", pt: "Pensou", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S3C.mp3") },
        { text: "TAUGHT", pt: "Ensinou", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S3D.mp3") },
        { text: "PATH", pt: "Caminho, trilha", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. Thought e taught soaram diferentes?",
      foco: "th",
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
        ["THOUGHT", "TAUGHT"],
        ["PATH", "PAT"],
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
        { text: "I thought you taught English.", pt: "Eu achei que você ensinava inglês.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S5A.mp3") },
        { text: "Thanks for the tea.", pt: "Obrigado pelo chá.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S5B.mp3") },
        { text: "The path to the theater is long.", pt: "O caminho até o teatro é longo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron09S5C.mp3") },
      ],
      tip: "Frases rápidas escondem o TH. Grave, ouça e veja se cada TH continua lá.",
      foco: "th",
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

import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 4) · TH at the Start.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron04S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ · Lesson 4";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THANK",
      audios: [
        { label: "Audio 1", say: "thank", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S1A.mp3") },
        { label: "Audio 2", say: "tank", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Yes! The first one is THANK. The second one is TANK, with a T.",
      wrong: "Listen again: the first one is THANK, with the tongue between the teeth. The second one is TANK.",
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
        "Coloque a ponta da língua levemente entre os dentes.",
        "Solte o ar.",
        "Não transforme o som em T ou F.",
      ],
      tip: "Exagere no começo: segure a língua entre os dentes por um segundo antes de dizer o resto da palavra. Th... ank!",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THANK", pt: "Agradecer", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S3A.mp3") },
        { text: "THING", pt: "Coisa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S3B.mp3") },
        { text: "THIN", pt: "Fino, magro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S3C.mp3") },
        { text: "THICK", pt: "Grosso", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S3D.mp3") },
        { text: "THEATER", pt: "Teatro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O TH do começo apareceu inteiro, sem virar T?",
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
        ["THIN", "TIN"],
        ["THICK", "TICK"],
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
        { text: "Thanks for the gift.", pt: "Obrigado pelo presente.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S5A.mp3") },
        { text: "My phone is very thin.", pt: "Meu celular é muito fino.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S5B.mp3") },
        { text: "I think the theater is open.", pt: "Acho que o teatro está aberto.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron04S5C.mp3") },
      ],
      tip: "Marque cada TH do começo das palavras. Fale devagar e depois na velocidade normal.",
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

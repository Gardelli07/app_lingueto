import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The TH Sounds (Set 1, aula 12) · TH in Sentences.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron12S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/θ/ + /ð/ · Lesson 12";

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "THANKS",
      audios: [
        { label: "Audio 1", say: "thanks", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S1A.mp3") },
        { label: "Audio 2", say: "tanks", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! The first one is THANKS. The second one, “tanks”, has a T.",
      wrong: "Listen again: the first one is THANKS, with the TH. The second one has a T.",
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
        "Encontre todos os TH da frase antes de falar.",
        "Decida: só ar /θ/ ou com vibração /ð/?",
        "Fale devagar, depois na velocidade normal.",
      ],
      tip: "Palavras pequenas como the, this, that e they quase sempre usam /ð/ (com vibração). Palavras como think, thank e three usam /θ/ (só ar).",
    },
  },
  {
    component: "Exercise36",
    activity: {
      stage: 3,
      lessonTag: LESSON_TAG,
      title: "Let’s practice the sound!",
      items: [
        { text: "THANKS", pt: "Obrigado", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S3A.mp3") },
        { text: "MOTHER", pt: "Mãe", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S3B.mp3") },
        { text: "NOTHING", pt: "Nada", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S3C.mp3") },
        { text: "EVERYTHING", pt: "Tudo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S3D.mp3") },
        { text: "WITH", pt: "Com", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. TH no começo, no meio e no fim: todos com a língua entre os dentes.",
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
        { text: "Thank you for everything.", pt: "Obrigado por tudo.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S5A.mp3") },
        { text: "My mother and father are there.", pt: "Minha mãe e meu pai estão lá.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S5B.mp3") },
        { text: "I think that’s their car.", pt: "Acho que aquele é o carro deles.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron12S5C.mp3") },
      ],
      tip: "Leia a frase uma vez marcando os TH. Depois fale sem parar.",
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

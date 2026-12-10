import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The H Sound (Set 4, aula 4) · H in Sentences /h/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron41S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/h/ · Lesson 4";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["!th", "!sh", "!ch", "!gh", "!ph", "h"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "WHO",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "woo", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S1A.mp3") },
        { label: "Audio 2", say: "who", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! In WHO the W is silent and the H is pronounced: “hoo”.",
      wrong: "Listen again: Audio 2 is WHO, said the right way. Audio 1 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "h",
      caption: "Vista lateral da boca ao produzir /h/",
      steps: [
        "Encontre os H da frase antes de falar.",
        "Separe os H falados (house, who) dos mudos (hour).",
        "Fale cada H falado com um sopro leve.",
      ],
      tip: "WHO, WHOSE e WHOLE começam com som de H: o W não é falado.",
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
        { text: "WHO", pt: "Quem", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S3A.mp3") },
        { text: "WHOLE", pt: "Inteiro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S3B.mp3") },
        { text: "HOW", pt: "Como", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S3C.mp3") },
        { text: "HERE", pt: "Aqui", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S3D.mp3") },
        { text: "HEAVY", pt: "Pesado", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O H saiu como um sopro leve, sem raspar a garganta?",
      foco: "hh",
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
        ["HAND", "AND"],
        ["HIGH", "EYE"],
        ["HEAT", "EAT"],
      ],
      right: "Great! You heard the H!",
      wrong: "Not quite! Listen again: the H is a soft breath before the vowel.",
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
        { text: "Who is he?", pt: "Quem é ele?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S5A.mp3") },
        { text: "How did you get here?", pt: "Como você chegou aqui?", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S5B.mp3") },
        { text: "Harry has a heavy bag.", pt: "O Harry tem uma mala pesada.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron41S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada H da frase: falado ou mudo? Depois repita na velocidade normal.",
      foco: "hh",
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

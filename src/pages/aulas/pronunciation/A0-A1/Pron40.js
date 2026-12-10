import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The H Sound (Set 4, aula 3) · Silent H.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron40S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "Silent H · Lesson 3";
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
      word: "HOUR",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "hour", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S1A.mp3") },
        { label: "Audio 2", say: "our", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 0,
      right: "Yes! HOUR and OUR sound the same. In HOUR, the H is silent.",
      wrong: "Listen again: HOUR and OUR sound the same. The H is silent.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: null,
      caption: "H mudo: a palavra começa direto na vogal",
      steps: [
        "Algumas palavras têm H escrito, mas mudo.",
        "O som começa direto na vogal: hour = “auer”.",
        "Antes delas usamos AN: an hour, an honest man.",
      ],
      tip: "Dica de ouro: se você vê AN antes de uma palavra com H, o H é mudo. As mais comuns: hour, honest, honor e heir.",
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
        { text: "HOUR", pt: "Hora", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S3A.mp3") },
        { text: "HONEST", pt: "Honesto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S3B.mp3") },
        { text: "HONOR", pt: "Honra", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S3C.mp3") },
        { text: "HEIR", pt: "Herdeiro", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S3D.mp3") },
        { text: "HERB", pt: "Erva (EUA: H mudo)", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S3E.mp3") },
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
        ["HEIR", "HAIR"],
        ["HOUR", "HOW"],
        ["HONOR", "HONK"],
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
        { text: "I’ll be there in an hour.", pt: "Estarei aí em uma hora.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S5A.mp3") },
        { text: "He is an honest man.", pt: "Ele é um homem honesto.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S5B.mp3") },
        { text: "It’s an honor to meet you.", pt: "É uma honra conhecer você.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron40S5C.mp3") },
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

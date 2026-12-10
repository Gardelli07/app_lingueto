import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · The R Sound (Set 3, aula 4) · R or H? (Sentences) /r/ x /h/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron30S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/r/ x /h/ · Lesson 4";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = ["!th", "!sh", "!ch", "!wh", "!gh", "!ph", "r", "h"];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "RIGHT",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "height", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S1A.mp3") },
        { label: "Audio 2", say: "right", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! RIGHT (certo) has R. HEIGHT (altura) has H.",
      wrong: "Listen again: Audio 2 is RIGHT, said the right way. Audio 1 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "r",
      caption: "Vista lateral da boca ao produzir o R americano /r/",
      steps: [
        "Encontre os R e os H da frase antes de falar.",
        "H: só ar. R: língua levantada.",
        "Palavras com R e H juntas são o melhor treino.",
      ],
      tip: "Treine com nomes: Harry, Rachel, Henry, Rose. Cada um tem que soar diferente.",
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
        { text: "RIGHT", pt: "Certo, direita", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S3A.mp3") },
        { text: "HOUSE", pt: "Casa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S3B.mp3") },
        { text: "HURRY", pt: "Pressa", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S3C.mp3") },
        { text: "ROOM", pt: "Quarto", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S3D.mp3") },
        { text: "HUNGRY", pt: "Com fome", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. O R ficou com a língua levantada, sem virar H e sem bater?",
      foco: "r,hh",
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
        ["ROT", "HOT"],
        ["RIGHT", "HEIGHT"],
        ["ROPE", "HOPE"],
      ],
      right: "Great! You heard the American R!",
      wrong: "Not quite! Listen again: for the R, the tongue goes up and back without touching.",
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
        { text: "Turn right at the red house.", pt: "Vire à direita na casa vermelha.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S5A.mp3") },
        { text: "Harry runs in the rain.", pt: "O Harry corre na chuva.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S5B.mp3") },
        { text: "Hurry, Rachel!", pt: "Depressa, Rachel!", audioSource: require("../../../../../mp3/PR/A0-A1/Pron30S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada R da frase. Depois repita na velocidade normal.",
      foco: "r,hh",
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

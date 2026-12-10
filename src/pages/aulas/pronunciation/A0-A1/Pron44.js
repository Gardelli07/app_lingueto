import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 2) · Ship or Sheep? (Pairs) /ɪ/ x /iː/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron44S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɪ/ x /iː/ · Lesson 2";
// Letras em azul (ver src/exc/pronunciation/highlight.js).
const DESTAQUE = [];

const LESSON_SLIDES = [
  {
    component: "Exercise34",
    activity: {
      stage: 1,
      lessonTag: LESSON_TAG,
      title: "Can you hear the difference?",
      instruction: "Listen carefully to the two pronunciations.",
      word: "L[I]VE",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "live", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S1A.mp3") },
        { label: "Audio 2", say: "leave", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Right! LIVE (morar) is short. LEAVE (sair) is long.",
      wrong: "Listen again: Audio 1 is LIVE, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "iy-ih",
      caption: "A boca de frente nos dois sons: /ɪ/ x /iː/",
      steps: [
        "Ouça o tamanho da vogal: curta ou longa.",
        "Curta: boca relaxada. Longa: sorriso.",
        "Uma vogal errada muda a palavra: live (morar) e leave (sair).",
      ],
      tip: "Faça um teste: fale leave segurando o som por dois segundos e live bem rápido.",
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
        { text: "L[I]VE", pt: "Morar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S3A.mp3") },
        { text: "L[EA]VE", pt: "Sair", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S3B.mp3") },
        { text: "F[I]LL", pt: "Encher", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S3C.mp3") },
        { text: "F[EE]L", pt: "Sentir", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S3D.mp3") },
        { text: "B[I]T", pt: "Pedaço", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "ih,iy",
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
        ["LIVE", "LEAVE"],
        ["FILL", "FEEL"],
        ["HILL", "HEEL"],
      ],
      right: "Great! You heard the right vowel!",
      wrong: "Not quite! Listen again and pay attention to the length and the shape of the vowel.",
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
        { text: "I l[i]ve here, but I l[ea]ve at s[i]x.", pt: "Eu moro aqui, mas saio às seis.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S5A.mp3") },
        { text: "I f[ee]l happy.", pt: "Eu me sinto feliz.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S5B.mp3") },
        { text: "F[i]ll the cup, pl[ea]se.", pt: "Encha o copo, por favor.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron44S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "ih,iy",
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

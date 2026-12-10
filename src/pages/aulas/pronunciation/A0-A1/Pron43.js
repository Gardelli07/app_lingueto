import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 1) · Ship or Sheep? (Learn) /ɪ/ x /iː/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron43S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɪ/ x /iː/ · Lesson 1";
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
      word: "SH[EE]P",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "sheep", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S1A.mp3") },
        { label: "Audio 2", say: "ship", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! SHEEP has a long EE. SHIP has a short I.",
      wrong: "Listen again: Audio 1 is SHEEP, said the right way. Audio 2 sounds different.",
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
        "/iː/ (sheep): lábios esticados, como num sorriso, som longo.",
        "/ɪ/ (ship): boca relaxada, som curto.",
        "Não fale os dois do mesmo jeito: a vogal muda a palavra.",
      ],
      tip: "O I curto de ship fica entre o nosso “i” e o “ê”. O EE de sheep é um “iii” comprido.",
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
        { text: "SH[EE]P", pt: "Ovelha", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S3A.mp3") },
        { text: "SH[I]P", pt: "Navio", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S3B.mp3") },
        { text: "S[EA]T", pt: "Assento", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S3C.mp3") },
        { text: "S[I]T", pt: "Sentar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S3D.mp3") },
        { text: "[EA]T", pt: "Comer", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "iy,ih",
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
        ["SHEEP", "SHIP"],
        ["SEAT", "SIT"],
        ["LEAVE", "LIVE"],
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
        { text: "S[i]t [i]n th[i]s s[ea]t.", pt: "Sente nesta cadeira.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S5A.mp3") },
        { text: "I can s[ee] a sh[i]p.", pt: "Eu consigo ver um navio.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S5B.mp3") },
        { text: "The sh[ee]p [ea]t gr[ee]n grass.", pt: "As ovelhas comem grama verde.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron43S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "iy,ih",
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

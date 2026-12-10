import createLessonScreen from "../../LessonScreen";

// Pronunciation Lab · Long and Short Vowels (Set 5, aula 17) · Hot or Home? (Pairs) /ɑ/ x /oʊ/.
// Gerado de aulas_pronunciation_A0-A1_set01a11.txt. Molde: Pron01.
// Audios em mp3/PR/A0-A1/Pron59S<slide><A-E>.mp3; no slide 4 a voz e a do celular.

const LESSON_TAG = "/ɑ/ x /oʊ/ · Lesson 17";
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
      word: "N[O]T",
      destaque: DESTAQUE,
      audios: [
        { label: "Audio 1", say: "not", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S1A.mp3") },
        { label: "Audio 2", say: "note", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S1B.mp3") },
      ],
      question: "Do they sound the same?",
      options: ["Yes, they sound the same.", "No, they sound different."],
      answer: 1,
      right: "Exactly! NOT has an open “á”. NOTE has “ôu”.",
      wrong: "Listen again: Audio 1 is NOT, said the right way. Audio 2 sounds different.",
    },
  },
  {
    component: "Exercise35",
    activity: {
      stage: 2,
      lessonTag: LESSON_TAG,
      mouth: "aa-ow",
      caption: "A boca de frente nos dois sons: /ɑ/ x /oʊ/",
      steps: [
        "Ouça: “á” aberto ou “ôu”?",
        "O /ɑ/ é aberto e reto. O /oʊ/ desliza de “ô” para “u”.",
        "Uma vogal errada muda a palavra: not e note.",
      ],
      tip: "Palavras com OA (boat, soap, coat) sempre fazem “ôu”.",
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
        { text: "D[O]CTOR", pt: "Médico", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S3A.mp3") },
        { text: "B[OA]T", pt: "Barco", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S3B.mp3") },
        { text: "S[O]CK", pt: "Meia", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S3C.mp3") },
        { text: "S[OA]P", pt: "Sabão", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S3D.mp3") },
        { text: "CL[O]SE", pt: "Fechar", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S3E.mp3") },
      ],
      tip: "Ouça o original e a sua gravação. A vogal saiu com o tamanho e a abertura certos?",
      foco: "aa,ow",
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
        ["NOT", "NOTE"],
        ["SOCK", "SOAK"],
        ["COP", "COPE"],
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
        { text: "The d[o]ctor has a b[oa]t.", pt: "O médico tem um barco.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S5A.mp3") },
        { text: "I need s[oa]p and s[o]cks.", pt: "Preciso de sabão e meias.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S5B.mp3") },
        { text: "Cl[o]se the door.", pt: "Feche a porta.", audioSource: require("../../../../../mp3/PR/A0-A1/Pron59S5C.mp3") },
      ],
      tip: "Fale devagar e confira cada vogal da frase. Depois repita na velocidade normal.",
      foco: "aa,ow",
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

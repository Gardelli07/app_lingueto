import createLessonScreen from "../../LessonScreen";

// Feedback & difficult conversations (C1-C2), aula 4 (Hedging: kinda, sorta). Set 13 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "It's sort of what I was expecting.",
          real: "It's sorta what I was expectin'.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn64S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn64S1R.mp3"),
          options: [
            "It's sort of what I was accepting.",
            "It's sort of what I was expecting.",
            "It's not what I was expecting.",
            "It's sort of what I expected.",
          ],
          correctAnswer: "It's sort of what I was expecting.",
          reductions: [["sort of", "sorta"], ["expecting", "expectin'"]],
          hint: "Sorta, expectin'.",
          explanation: "**Sort of** suaviza a frase.",
          correction: "You heard: **“It's sort of what I was expecting.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I kind of think we should wait.",
          real: "I kinda think we oughta wait.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn64S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn64S2R.mp3"),
          options: [
            "I kind of think we should leave.",
            "I think we should wait.",
            "I kind of thought we should wait.",
            "I kind of think we should wait.",
          ],
          correctAnswer: "I kind of think we should wait.",
          reductions: [["kind of", "kinda"], ["should", "oughta"]],
          hint: "Kinda e oughta.",
          explanation: "**Kinda** suaviza a opinião.",
          correction: "You heard: **“I kind of think we should wait.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm not going to lie, it was a bit rough.",
          real: "I'm not gonna lie, it was a bit rough.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn64S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn64S3R.mp3"),
          options: [
            "I'm not going to lie, it was a bit tough.",
            "I won't lie, it was rough.",
            "I'm not going to lie, it was a bit rough.",
            "I'm not lying, it was a bit rough.",
          ],
          correctAnswer: "I'm not going to lie, it was a bit rough.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "**A bit rough** = meio difícil.",
          correction: "You heard: **“I'm not going to lie, it was a bit rough.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's, like, kinda off.",
          transcript: "It's, like, kinda **off**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn64S4.mp3"),
          options: ["off", "of", "often"],
          correctAnswer: "off",
          hint: "Off = esquisito.",
          explanation: "**Kinda off** = meio estranho.",
          correction: "You heard: “It's, like, kinda **off**.”",
        },
      ],
    },
  },
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "I mean, it's not the worst, I guess.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn64S5.mp3"),
          options: [
            "I mean, it's not the worst, I guess.",
            "I mean, it's not the worse, I guess.",
            "I mean, it's not the worst, I'd guess.",
            "I mean, it's the worst, I guess.",
          ],
          correctAnswer: "I mean, it's not the worst, I guess.",
          hint: "Ouça worst.",
          explanation: "Hedging: **not the worst, I guess** = não é o pior, acho.",
          correction: "You heard: **“I mean, it's not the worst, I guess.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Theo",
          say: "Is it, like, a problem or whatever?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn64S6.mp3"),
          options: [
            "Whatever is a word.",
            "Kinda, yeah. Can we talk about it?",
            "Like what?",
            "It's a problem whatever.",
          ],
          correctAnswer: "Kinda, yeah. Can we talk about it?",
          hint: "Ele pergunta de forma vaga.",
          explanation: "Confirmar com hedging e propor conversa.",
          correction: "The best reply is **“Kinda, yeah. Can we talk about it?”**",
        },
      ],
    },
  },
  {
    key: "lesson-finish",
    type: "finish",
  },
];

export default createLessonScreen(LESSON_SLIDES, {
  storageKey: "@curso_progress_listening_A0-A1",
  nextRouteName: "Listening",
  screenName: "ListeningA0A1LessonScreen",
});

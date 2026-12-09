import createLessonScreen from "../../LessonScreen";

// Overheard (with noise) (C1-C2), aula 4 (Overlapping speakers). Set 11 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Wait, wait, let me finish.",
          real: "Wait, wait, lemme finish.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn54S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn54S1R.mp3"),
          options: [
            "Wait, wait, let me find it.",
            "Wait, let me finish.",
            "Wait, wait, let's finish.",
            "Wait, wait, let me finish.",
          ],
          correctAnswer: "Wait, wait, let me finish.",
          reductions: [["let me", "lemme"]],
          hint: "Lemme.",
          explanation: "**Let me finish** = deixa eu terminar.",
          correction: "You heard: **“Wait, wait, let me finish.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Sorry, go ahead, you were saying?",
          real: "Sorry, go 'head, ya were sayin'?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn54S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn54S2R.mp3"),
          options: [
            "Sorry, go ahead, you were staying?",
            "Sorry, go ahead, you were saying?",
            "Sorry, go ahead, what were you saying?",
            "Sorry, go ahead, we were saying?",
          ],
          correctAnswer: "Sorry, go ahead, you were saying?",
          reductions: [["go ahead", "go 'head"], ["you", "ya"], ["saying", "sayin'"]],
          hint: "Várias reduções juntas.",
          explanation: "Muito bem!",
          correction: "You heard: **“Sorry, go ahead, you were saying?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "No, what I'm trying to say is...",
          real: "No, whaddI'm tryna say is...",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn54S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn54S3R.mp3"),
          options: [
            "No, what I'm trying to say is...",
            "No, what I'm trying to see is...",
            "No, what I tried to say is...",
            "No, what I'm going to say is...",
          ],
          correctAnswer: "No, what I'm trying to say is...",
          reductions: [["what I'm", "whaddI'm"], ["trying to", "tryna"]],
          hint: "Tryna = trying to.",
          explanation: "Ótimo!",
          correction: "You heard: **“No, what I'm trying to say is...”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Hold on, hold on.",
          transcript: "Hold on, **hold** on.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn54S4.mp3"),
          options: ["hold", "hole", "old"],
          correctAnswer: "hold",
          hint: "Hold on = espera.",
          explanation: "**Hold on** = espera aí.",
          correction: "You heard: “Hold on, **hold** on.”",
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
          say: "Can I just jump in here?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn54S5.mp3"),
          options: [
            "Can I just jump in there?",
            "Can I just jump here?",
            "Can I just jump in here?",
            "Can I just chime in here?",
          ],
          correctAnswer: "Can I just jump in here?",
          hint: "Jump in = entrar na conversa.",
          explanation: "**Jump in** = interromper educadamente.",
          correction: "You heard: **“Can I just jump in here?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Friend",
          say: "No, but listen—",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn54S6.mp3"),
          options: [
            "I'm listening to no.",
            "Sorry, let me just finish my point.",
            "But what?",
            "No.",
          ],
          correctAnswer: "Sorry, let me just finish my point.",
          hint: "Ele interrompeu você.",
          explanation: "Retomar a palavra com educação.",
          correction: "The best reply is **“Sorry, let me just finish my point.”**",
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

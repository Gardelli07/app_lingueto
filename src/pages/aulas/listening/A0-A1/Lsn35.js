import createLessonScreen from "../../LessonScreen";

// Phone calls (A0-A1), aula 4 (Can I call ya back?). Set 7 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Can I call you back?",
          real: "Can I call ya back?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn35S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn35S1R.mp3"),
          options: ["Can I call you black?", "Can you call me back?", "Can I call you back?"],
          correctAnswer: "Can I call you back?",
          reductions: [["you", "ya"]],
          hint: "You vira ya.",
          explanation: "**Call ya back** = call you back.",
          correction: "You heard: **“Can I call you back?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to go.",
          real: "I gotta go.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn35S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn35S2R.mp3"),
          options: ["I've got a goal.", "I've got to go.", "I want to go."],
          correctAnswer: "I've got to go.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "**Gotta go** = preciso ir.",
          correction: "You heard: **“I've got to go.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you doing?",
          real: "Whatcha doing?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn35S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn35S3R.mp3"),
          options: ["What are you doing?", "What are you doing now?", "Where are you going?"],
          correctAnswer: "What are you doing?",
          reductions: [["what are you", "whatcha"]],
          hint: "Três palavras viram uma.",
          explanation: "**Whatcha** = what are you.",
          correction: "You heard: **“What are you doing?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Hang on a second.",
          transcript: "Hang on a **second**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn35S4.mp3"),
          options: ["seconds", "sec", "second"],
          correctAnswer: "second",
          hint: "Quer dizer um momentinho.",
          explanation: "**Hang on a second** = espera um segundo.",
          correction: "You heard: “Hang on a **second**.”",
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
          say: "I can't hear you.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn35S5.mp3"),
          options: ["I can hear you.", "I can't hear you.", "I can't see you."],
          correctAnswer: "I can't hear you.",
          hint: "A ligação está ruim.",
          explanation: "**I can't hear you** = Não estou te ouvindo.",
          correction: "You heard: **“I can't hear you.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Kim",
          say: "Hey, it's me. Is this a bad time?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn35S6.mp3"),
          options: ["Kinda. Can I call you later?", "It's 3 p.m.", "Yes, it's me."],
          correctAnswer: "Kinda. Can I call you later?",
          hint: "Ela pergunta se é uma hora ruim.",
          explanation: "**Kinda** = mais ou menos. Pedir para ligar depois é educado.",
          correction: "The best reply is **“Kinda. Can I call you later?”**",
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

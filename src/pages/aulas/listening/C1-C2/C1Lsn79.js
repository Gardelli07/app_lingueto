import createLessonScreen from "../../LessonScreen";

// Final review (C1-C2), aula 4 (The native-speed challenge). Set 16 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What did you end up doing?",
          real: "Whadja end up doin'?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn79S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn79S1R.mp3"),
          options: [
            "What did you end up buying?",
            "What do you end up doing?",
            "What did you start doing?",
            "What did you end up doing?",
          ],
          correctAnswer: "What did you end up doing?",
          reductions: [["what did you", "whadja"], ["doing", "doin'"]],
          hint: "Whadja doin'.",
          explanation: "**End up** = acabar fazendo.",
          correction: "You heard: **“What did you end up doing?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I would have told you if I'd known.",
          real: "I woulda tolja if I'd known.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn79S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn79S2R.mp3"),
          options: [
            "I would have told you if I'd known.",
            "I would tell you if I knew.",
            "I could have told you if I'd known.",
            "I would have told them if I'd known.",
          ],
          correctAnswer: "I would have told you if I'd known.",
          reductions: [["would have", "woulda"], ["told you", "tolja"]],
          hint: "Woulda tolja.",
          explanation: "Ótimo!",
          correction: "You heard: **“I would have told you if I'd known.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Don't you think it's kind of weird?",
          real: "Doncha think it's kinda weird?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn79S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn79S3R.mp3"),
          options: [
            "Don't you think it's kind of wired?",
            "Do you think it's kind of weird?",
            "Don't you think it's very weird?",
            "Don't you think it's kind of weird?",
          ],
          correctAnswer: "Don't you think it's kind of weird?",
          reductions: [["don't you", "doncha"], ["kind of", "kinda"]],
          hint: "Doncha kinda.",
          explanation: "Muito bem!",
          correction: "You heard: **“Don't you think it's kind of weird?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Gotta run, catch ya later.",
          transcript: "Gotta run, **catch** ya later.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn79S4.mp3"),
          options: ["catch", "cash", "catches"],
          correctAnswer: "catch",
          hint: "Catch you later = até mais.",
          explanation: "**Catch ya later** = até mais.",
          correction: "You heard: “Gotta run, **catch** ya later.”",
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
          say: "I dunno, it's whatever.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn79S5.mp3"),
          options: [
            "I dunno, it's whenever.",
            "I dunno, it's whatever.",
            "I don't know, it's whatever.",
            "I dunno, it's wherever.",
          ],
          correctAnswer: "I dunno, it's whatever.",
          hint: "Ouça a última palavra.",
          explanation: "**Whatever** = tanto faz.",
          correction: "You heard: **“I dunno, it's whatever.”**",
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
          say: "Whatcha been up to?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn79S6.mp3"),
          options: ["Not much, just work. You?", "Up to ten.", "I've been.", "Whatcha?"],
          correctAnswer: "Not much, just work. You?",
          hint: "Whatcha been up to? = o que tem feito?",
          explanation: "Responder e devolver a pergunta.",
          correction: "The best reply is **“Not much, just work. You?”**",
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

import createLessonScreen from "../../LessonScreen";

// Health & gym (B1-B2), aula 3 (C'mon, ya got this). Set 14 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Come on, you've got this!",
          real: "C'mon, ya got this!",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn68S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn68S1R.mp3"),
          options: [
            "Come on, you got it?",
            "Come on, you've got this!",
            "Come on, you're the best!",
          ],
          correctAnswer: "Come on, you've got this!",
          reductions: [["come on", "c'mon"], ["you've", "ya"]],
          hint: "Come on vira c'mon.",
          explanation: "**C'mon, ya got this!** = Vamos, você consegue!",
          correction: "You heard: **“Come on, you've got this!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Give me five more.",
          real: "Gimme five more.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn68S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn68S2R.mp3"),
          options: ["Give me five more.", "Give me nine more.", "Give him five more."],
          correctAnswer: "Give me five more.",
          reductions: [["give me", "gimme"]],
          hint: "Give me vira gimme.",
          explanation: "Muito bem!",
          correction: "You heard: **“Give me five more.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You don't have to go so fast.",
          real: "Ya don't hafta go so fast.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn68S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn68S3R.mp3"),
          options: [
            "You don't have to go so far.",
            "You have to go so fast.",
            "You don't have to go so fast.",
          ],
          correctAnswer: "You don't have to go so fast.",
          reductions: [["you", "ya"], ["have to", "hafta"]],
          hint: "Have to vira hafta.",
          explanation: "Muito bem!",
          correction: "You heard: **“You don't have to go so fast.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm gonna need a minute.",
          transcript: "I'm gonna need a **minute**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn68S4.mp3"),
          options: ["minnow", "minute", "mint"],
          correctAnswer: "minute",
          hint: "É uma unidade de tempo.",
          explanation: "**Need a minute** = preciso de um minuto.",
          correction: "You heard: “I'm gonna need a **minute**.”",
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
          say: "Lemme catch my breath.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn68S5.mp3"),
          options: [
            "Lemme catch my breath.",
            "Let me catch my bread.",
            "Lemme catch my breath now.",
          ],
          correctAnswer: "Lemme catch my breath.",
          hint: "Catch my breath = recuperar o fôlego.",
          explanation: "**Catch my breath** = recuperar o fôlego.",
          correction: "You heard: **“Lemme catch my breath.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Trainer",
          say: "Whaddaya think? One more set?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn68S6.mp3"),
          options: ["I think a set.", "Sets are good.", "Ugh, OK. One more."],
          correctAnswer: "Ugh, OK. One more.",
          hint: "Ele propõe mais uma série.",
          explanation: "Aceitar com bom humor é natural.",
          correction: "The best reply is **“Ugh, OK. One more.”**",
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

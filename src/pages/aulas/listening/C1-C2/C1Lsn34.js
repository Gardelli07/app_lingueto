import createLessonScreen from "../../LessonScreen";

// Idioms in context (C1-C2), aula 4 (Idioms at speed). Set 7 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to call it a day.",
          real: "I'm gonna call it a day.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn34S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn34S1R.mp3"),
          options: [
            "I'm going to call it today.",
            "I'm going to call a day.",
            "I'm going to call it a day.",
            "I'll call it a day.",
          ],
          correctAnswer: "I'm going to call it a day.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "**Call it a day** = encerrar o dia.",
          correction: "You heard: **“I'm going to call it a day.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Don't you want to sleep on it?",
          real: "Doncha wanna sleep on it?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn34S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn34S2R.mp3"),
          options: [
            "Don't you want to sleep in it?",
            "Don't you want to sleep on it?",
            "Do you want to sleep on it?",
            "Don't you want to keep on it?",
          ],
          correctAnswer: "Don't you want to sleep on it?",
          reductions: [["don't you", "doncha"], ["want to", "wanna"]],
          hint: "Don't you vira doncha.",
          explanation: "**Sleep on it** = pensar com calma.",
          correction: "You heard: **“Don't you want to sleep on it?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You've hit the nail on the head.",
          real: "Ya hit the nail on the head.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn34S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn34S3R.mp3"),
          options: [
            "You've hit the nail on the head.",
            "You've hit the nail on the bed.",
            "You hit the mail on the head.",
            "You've hit the nail in the head.",
          ],
          correctAnswer: "You've hit the nail on the head.",
          reductions: [["you've", "ya"]],
          hint: "You've vira ya.",
          explanation: "**Hit the nail on the head** = acertar em cheio.",
          correction: "You heard: **“You've hit the nail on the head.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It costs an arm and a leg.",
          transcript: "It costs an **arm** and a leg.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn34S4.mp3"),
          options: ["harm", "art", "arm"],
          correctAnswer: "arm",
          hint: "Expressão: custa caríssimo.",
          explanation: "**An arm and a leg** = os olhos da cara.",
          correction: "You heard: “It costs an **arm** and a leg.”",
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
          say: "Let's play it by ear.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn34S5.mp3"),
          options: [
            "Let's play it by year.",
            "Let's pay it by ear.",
            "Let's play it by ear.",
            "Let's play it by here.",
          ],
          correctAnswer: "Let's play it by ear.",
          hint: "Play it by ear = improvisar.",
          explanation: "**Play it by ear** = ver na hora.",
          correction: "You heard: **“Let's play it by ear.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Margot",
          say: "Wanna grab a bite?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn34S6.mp3"),
          options: ["Bites hurt.", "Grab it.", "I wanna bite.", "Sure, I'm starving."],
          correctAnswer: "Sure, I'm starving.",
          hint: "Grab a bite = comer algo rápido.",
          explanation: "Aceitar com entusiasmo.",
          correction: "The best reply is **“Sure, I'm starving.”**",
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

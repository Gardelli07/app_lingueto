import createLessonScreen from "../../LessonScreen";

// Weekend plans (A0-A1), aula 2 (Wanna go out?). Set 11 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to go out tonight?",
          real: "Wanna go out tonight?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn53S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn53S1R.mp3"),
          options: [
            "Do you want to stay in tonight?",
            "Did you go out tonight?",
            "Do you want to go out tonight?",
          ],
          correctAnswer: "Do you want to go out tonight?",
          reductions: [["do you want to", "wanna"]],
          hint: "No inglês falado, do you some e sobra só wanna.",
          explanation: "**Wanna go out?** = Quer sair?",
          correction: "You heard: **“Do you want to go out tonight?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I don't know.",
          real: "I dunno.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn53S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn53S2R.mp3"),
          options: ["I do know.", "I don't know.", "I don't go."],
          correctAnswer: "I don't know.",
          reductions: [["don't know", "dunno"]],
          hint: "Don't know vira dunno.",
          explanation: "**Dunno** = don't know.",
          correction: "You heard: **“I don't know.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Give me a minute.",
          real: "Gimme a minute.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn53S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn53S3R.mp3"),
          options: ["Give me a minute.", "Give me a minute or two.", "Give him a minute."],
          correctAnswer: "Give me a minute.",
          reductions: [["give me", "gimme"]],
          hint: "Give me vira gimme.",
          explanation: "**Gimme** = give me.",
          correction: "You heard: **“Give me a minute.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We're gonna be late!",
          transcript: "We're gonna be **late**!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn53S4.mp3"),
          options: ["lake", "later", "late"],
          correctAnswer: "late",
          hint: "É o contrário de cedo.",
          explanation: "**Gonna be late** = vamos nos atrasar.",
          correction: "You heard: “We're gonna be **late**!”",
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
          say: "Let's get pizza.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn53S5.mp3"),
          options: ["Let's get pizzas.", "Let's get pizza.", "Let's eat pizza."],
          correctAnswer: "Let's get pizza.",
          hint: "Ouça o verbo e o final.",
          explanation: "**Let's get pizza** = Vamos pegar uma pizza.",
          correction: "You heard: **“Let's get pizza.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Leo",
          say: "Whatcha doin' tonight?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn53S6.mp3"),
          options: ["Nothing much. Why?", "I'm Leo.", "Yesterday was fun."],
          correctAnswer: "Nothing much. Why?",
          hint: "Ele pergunta o que você vai fazer hoje à noite.",
          explanation: "**Nothing much. Why?** = Nada demais. Por quê?",
          correction: "The best reply is **“Nothing much. Why?”**",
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

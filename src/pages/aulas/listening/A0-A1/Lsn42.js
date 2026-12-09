import createLessonScreen from "../../LessonScreen";

// Home & neighbors (A0-A1), aula 1 (The new neighbor). Set 9 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a vizinha traz?",
          lines: [
            { who: "Helen", speaker: 0, text: "Hi! I'm Helen from next door. I made you some cookies." },
            { who: "Ray", speaker: 1, text: "Oh, thank you! That's so nice." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn42S1.mp3"),
          options: ["Coffee.", "Cookies.", "A cake."],
          correctAnswer: "Cookies.",
          hint: "Ouça o que ela fez.",
          explanation: "Isso! Ela trouxe **cookies** (biscoitos).",
          correction: "A resposta é **Cookies.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I live in the blue house.",
          transcript: "I live in the **blue** house.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn42S2.mp3"),
          options: ["blue", "blew", "bloom"],
          correctAnswer: "blue",
          hint: "É uma cor.",
          explanation: "**The blue house** = a casa azul.",
          correction: "You heard: “I live in the **blue** house.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Helen",
          say: "Do you need anything?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn42S3.mp3"),
          options: ["Yes, I'm Ray.", "It's next door.", "No, I'm fine. Thank you!"],
          correctAnswer: "No, I'm fine. Thank you!",
          hint: "Ela oferece ajuda.",
          explanation: "**I'm fine. Thank you!** recusa com educação.",
          correction: "The best reply is **“No, I'm fine. Thank you!”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Onde eles estão?",
          lines: [
            { who: "Helen", speaker: 0, text: "Your garden is beautiful!" },
            { who: "Ray", speaker: 1, text: "Thanks! Come in, the door is open." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn42S4.mp3"),
          options: ["At a park.", "At Ray's house.", "At a store."],
          correctAnswer: "At Ray's house.",
          hint: "Jardim e porta da casa.",
          explanation: "Exato! Na **casa do Ray**.",
          correction: "A resposta é **At Ray's house.**",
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
          say: "We moved here last week.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn42S5.mp3"),
          options: [
            "We moved here last week.",
            "We moved here last weekend.",
            "We moved there last week.",
          ],
          correctAnswer: "We moved here last week.",
          hint: "Ouça o final da frase.",
          explanation: "**Last week** = semana passada.",
          correction: "You heard: **“We moved here last week.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to come over for dinner?",
          real: "D'ya wanna come over for dinner?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn42S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn42S6R.mp3"),
          options: [
            "Do you want to come over for lunch?",
            "Did you come over for dinner?",
            "Do you want to come over for dinner?",
          ],
          correctAnswer: "Do you want to come over for dinner?",
          reductions: [["do you", "d'ya"], ["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "**Come over** = vir à minha casa.",
          correction: "You heard: **“Do you want to come over for dinner?”**",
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

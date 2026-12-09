import createLessonScreen from "../../LessonScreen";

// Free time & sports (A0-A1), aula 1 (At the gym). Set 14 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o treinador manda fazer primeiro?",
          lines: [
            { who: "Trainer", speaker: 0, text: "First, ten minutes on the bike." },
            { who: "Joe", speaker: 1, text: "OK, and then?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn67S1.mp3"),
          options: [
            "Ten minutes on the bike.",
            "Ten minutes of running.",
            "Two minutes on the bike.",
          ],
          correctAnswer: "Ten minutes on the bike.",
          hint: "Ouça depois de First.",
          explanation: "Isso! **Ten minutes on the bike**.",
          correction: "A resposta é **Ten minutes on the bike.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's stretch before we start.",
          transcript: "Let's **stretch** before we start.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn67S2.mp3"),
          options: ["stress", "street", "stretch"],
          correctAnswer: "stretch",
          hint: "É alongar.",
          explanation: "**Stretch** = alongar.",
          correction: "You heard: “Let's **stretch** before we start.”",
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
          say: "How do you feel?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn67S3.mp3"),
          options: ["I feel a bike.", "Tired, but good!", "It's a gym."],
          correctAnswer: "Tired, but good!",
          hint: "Ele quer saber como você está.",
          explanation: "**Tired, but good!** = Cansado, mas bem!",
          correction: "The best reply is **“Tired, but good!”**",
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
            { who: "Trainer", speaker: 0, text: "Now lift the weights, slowly." },
            { who: "Joe", speaker: 1, text: "Wow, these are heavy!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn67S4.mp3"),
          options: ["At a gym.", "At a library.", "At a restaurant."],
          correctAnswer: "At a gym.",
          hint: "Pesos e levantar.",
          explanation: "Exato! Na **academia**.",
          correction: "A resposta é **At a gym.**",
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
          say: "Drink some water.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn67S5.mp3"),
          options: ["Drink some milk.", "Bring some water.", "Drink some water."],
          correctAnswer: "Drink some water.",
          hint: "Ouça o verbo e a bebida.",
          explanation: "**Drink some water** = beba água.",
          correction: "You heard: **“Drink some water.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to feel it tomorrow!",
          real: "You're gonna feel it tomorrow!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn67S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn67S6R.mp3"),
          options: [
            "You're going to see it tomorrow!",
            "You're going to feel it tomorrow!",
            "You feel it tomorrow!",
          ],
          correctAnswer: "You're going to feel it tomorrow!",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Ha! **You're gonna feel it** = Amanhã você vai sentir!",
          correction: "You heard: **“You're going to feel it tomorrow!”**",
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

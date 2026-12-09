import createLessonScreen from "../../LessonScreen";

// Parties (A0-A1), aula 3 (A wedding toast). Set 16 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Que tipo de fala é esta?",
          lines: [
            { who: "Best man", speaker: 0, text: "Please raise your glasses to Ben and Lucy!" },
            { who: "Guests", speaker: 1, text: "To Ben and Lucy!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn79S1.mp3"),
          options: ["A wedding toast.", "A birthday song.", "A business meeting."],
          correctAnswer: "A wedding toast.",
          hint: "Raise your glasses = levantem as taças.",
          explanation: "Exato! Um **brinde** de casamento.",
          correction: "A resposta é **A wedding toast.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quem está se casando?",
          lines: [
            { who: "Best man", speaker: 0, text: "Please raise your glasses to Ben and Lucy!" },
            { who: "Guests", speaker: 1, text: "To Ben and Lucy!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn79S2.mp3"),
          options: ["Ben and Lily.", "Ken and Lucy.", "Ben and Lucy."],
          correctAnswer: "Ben and Lucy.",
          hint: "Ouça os nomes.",
          explanation: "Isso! **Ben and Lucy**.",
          correction: "A resposta é **Ben and Lucy.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "They met at a coffee shop.",
          transcript: "They **met** at a coffee shop.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn79S3.mp3"),
          options: ["meet", "met", "mat"],
          correctAnswer: "met",
          hint: "É o passado de meet.",
          explanation: "**Met** = conheceram-se.",
          correction: "You heard: “They **met** at a coffee shop.”",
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
          say: "Congratulations to the happy couple!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn79S4.mp3"),
          options: [
            "Congratulations to the happy couple!",
            "Congratulations to the happy cousin!",
            "Congratulations to the lucky couple!",
          ],
          correctAnswer: "Congratulations to the happy couple!",
          hint: "Couple = casal.",
          explanation: "**Happy couple** = casal feliz.",
          correction: "You heard: **“Congratulations to the happy couple!”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lucy",
          say: "Thank you for coming!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn79S5.mp3"),
          options: [
            "I'm coming.",
            "Thank you for coming too.",
            "Congratulations! It's beautiful.",
          ],
          correctAnswer: "Congratulations! It's beautiful.",
          hint: "A noiva agradece a presença.",
          explanation: "**Congratulations!** é o ideal.",
          correction: "The best reply is **“Congratulations! It's beautiful.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I want to say a few words.",
          real: "I wanna say a few words.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn79S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn79S6R.mp3"),
          options: [
            "I want to say a few things.",
            "I want to say a few words.",
            "I want to see a few words.",
          ],
          correctAnswer: "I want to say a few words.",
          reductions: [["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I want to say a few words.”**",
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

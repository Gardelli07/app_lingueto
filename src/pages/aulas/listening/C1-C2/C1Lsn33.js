import createLessonScreen from "../../LessonScreen";

// Idioms in context (C1-C2), aula 3 (Idioms that sound negative). Set 7 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Theo realmente quer dizer?",
          lines: [
            { who: "Margot", speaker: 0, text: "How was the presentation?" },
            { who: "Theo", speaker: 1, text: "I killed it!" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn33S1.mp3"),
          options: [
            "It went really well.",
            "It went terribly.",
            "Someone got hurt.",
            "He canceled it.",
          ],
          correctAnswer: "It went really well.",
          hint: "Killed it = arrasou.",
          explanation: "Isso! **Foi ótimo**: killed it = arrasou.",
          correction: "A resposta é **It went really well.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Margot quer dizer?",
          lines: [
            { who: "Theo", speaker: 0, text: "Good luck tonight!" },
            { who: "Margot", speaker: 1, text: "Thanks! Break a leg to you too at your show." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn33S2.mp3"),
          options: [
            "She wants him to get hurt.",
            "She's angry.",
            "She's wishing him good luck.",
            "She's canceling.",
          ],
          correctAnswer: "She's wishing him good luck.",
          hint: "Break a leg = boa sorte (teatro).",
          explanation: "Isso! **Break a leg** = boa sorte.",
          correction: "A resposta é **She's wishing him good luck.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Theo se sente?",
          lines: [
            { who: "Margot", speaker: 0, text: "You got the promotion!" },
            { who: "Theo", speaker: 1, text: "I'm on cloud nine!" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn33S3.mp3"),
          options: ["Confused.", "Extremely happy.", "Tired.", "Worried about the weather."],
          correctAnswer: "Extremely happy.",
          hint: "Cloud nine = nas nuvens.",
          explanation: "Isso! **Muito feliz**.",
          correction: "A resposta é **Extremely happy.**",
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
          say: "I'm a bit under the weather today.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn33S4.mp3"),
          options: [
            "Oh no. Take it easy, feel better.",
            "The weather is nice.",
            "Under what?",
            "Me too, it's sunny.",
          ],
          correctAnswer: "Oh no. Take it easy, feel better.",
          hint: "Under the weather = indisposto.",
          explanation: "Desejar melhoras é o certo.",
          correction: "The best reply is **“Oh no. Take it easy, feel better.”**",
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
          say: "This new restaurant is sick!",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn33S5.mp3"),
          options: [
            "Sick? Call a doctor.",
            "I'm sorry it's sick.",
            "Restaurants get sick.",
            "Let's go this weekend then!",
          ],
          correctAnswer: "Let's go this weekend then!",
          hint: "Sick aqui = incrível (gíria).",
          explanation: "Aceitar o convite implícito combina.",
          correction: "The best reply is **“Let's go this weekend then!”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That movie was a total blast.",
          transcript: "That movie was a total **blast**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn33S6.mp3"),
          options: ["last", "blast", "blush"],
          correctAnswer: "blast",
          hint: "Blast = muito divertido.",
          explanation: "**A blast** = muito divertido.",
          correction: "You heard: “That movie was a total **blast**.”",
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

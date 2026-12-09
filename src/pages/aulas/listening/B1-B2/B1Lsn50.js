import createLessonScreen from "../../LessonScreen";

// Neighbors & conflicts (B1-B2), aula 5 (Review of the set). Set 10 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o problema da Iris?",
          lines: [
            { who: "Iris", speaker: 0, text: "Water is coming through my ceiling." },
            { who: "Neighbor", speaker: 1, text: "Oh no! It might be my bathtub." },
            { who: "Iris", speaker: 0, text: "Can you check, please?" },
            { who: "Neighbor", speaker: 1, text: "Right away." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn50S1.mp3"),
          options: [
            "Her bathtub is broken.",
            "Water is coming through her ceiling.",
            "The neighbor is too loud.",
          ],
          correctAnswer: "Water is coming through her ceiling.",
          hint: "Ouça a primeira fala.",
          explanation: "Isso! **Water through the ceiling** = água vazando do teto.",
          correction: "A resposta é **Water is coming through her ceiling.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's sort this out.",
          transcript: "Let's **sort** this out.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn50S2.mp3"),
          options: ["sort", "short", "sore"],
          correctAnswer: "sort",
          hint: "Sort out = resolver.",
          explanation: "**Sort this out** = resolver isso.",
          correction: "You heard: “Let's **sort** this out.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Neighbor",
          say: "I'm really sorry about the damage.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn50S3.mp3"),
          options: ["Damage is sorry.", "Thanks for the damage.", "It's OK. Accidents happen."],
          correctAnswer: "It's OK. Accidents happen.",
          hint: "Ele pede desculpas pelo estrago.",
          explanation: "**Accidents happen** = acidentes acontecem.",
          correction: "The best reply is **“It's OK. Accidents happen.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You should have told me earlier.",
          real: "You shoulda told me earlier.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn50S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn50S4R.mp3"),
          options: [
            "You should tell me earlier.",
            "You should have told me earlier.",
            "You could have told me earlier.",
          ],
          correctAnswer: "You should have told me earlier.",
          reductions: [["should have", "shoulda"]],
          hint: "Should have vira shoulda.",
          explanation: "Muito bem!",
          correction: "You heard: **“You should have told me earlier.”**",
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
          say: "Let's split the cost of the repair.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn50S5.mp3"),
          options: [
            "Let's split the cost of the repair.",
            "Let's split the cost of the pair.",
            "Let's skip the cost of the repair.",
          ],
          correctAnswer: "Let's split the cost of the repair.",
          hint: "Split = dividir.",
          explanation: "**Split the cost** = dividir o custo.",
          correction: "You heard: **“Let's split the cost of the repair.”**",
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
          question: "O que está acontecendo?",
          lines: [
            { who: "Owen", speaker: 0, text: "Here, I baked you some cookies. Sorry about last week." },
            { who: "Iris", speaker: 1, text: "Aw, that's so sweet. Apology accepted." },
            { who: "Owen", speaker: 0, text: "Friends?" },
            { who: "Iris", speaker: 1, text: "Friends." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn50S6.mp3"),
          options: ["Owen is complaining.", "Owen is moving out.", "Owen is apologizing."],
          correctAnswer: "Owen is apologizing.",
          hint: "Sorry about last week.",
          explanation: "Isso! Ele está **pedindo desculpas**.",
          correction: "A resposta é **Owen is apologizing.**",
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

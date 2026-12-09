import createLessonScreen from "../../LessonScreen";

// Cars & repairs (B1-B2), aula 1 (At the mechanic). Set 6 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o problema do carro?",
          lines: [
            { who: "Mechanic", speaker: 0, text: "What seems to be the problem?" },
            { who: "Greg", speaker: 1, text: "There's a strange noise when I brake." },
            { who: "Mechanic", speaker: 0, text: "Sounds like the brake pads. Let me take a look." },
            { who: "Greg", speaker: 1, text: "How long will it take?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn26S1.mp3"),
          options: [
            "The engine doesn't start.",
            "A strange noise when he brakes.",
            "A flat tire.",
          ],
          correctAnswer: "A strange noise when he brakes.",
          hint: "Ouça depois de There's.",
          explanation: "Isso! **A noise when I brake**.",
          correction: "A resposta é **A strange noise when he brakes.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The brake pads are worn out.",
          transcript: "The brake pads are **worn** out.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn26S2.mp3"),
          options: ["worn", "warm", "born"],
          correctAnswer: "worn",
          hint: "Quer dizer gasto.",
          explanation: "**Worn out** = gasto.",
          correction: "You heard: “The brake pads are **worn** out.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mechanic",
          say: "It's going to cost about three hundred.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn26S3.mp3"),
          options: [
            "Three hundred cars?",
            "I'm going to the mechanic.",
            "That's more than I expected. What's included?",
          ],
          correctAnswer: "That's more than I expected. What's included?",
          hint: "Ele dá um orçamento.",
          explanation: "Perguntar o que está incluído é sensato.",
          correction: "The best reply is **“That's more than I expected. What's included?”**",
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
            { who: "Mechanic", speaker: 0, text: "Pull your car into bay two, please." },
            { who: "Greg", speaker: 1, text: "OK. Should I leave the keys?" },
            { who: "Mechanic", speaker: 0, text: "Yes, and I'll call you when it's ready." },
            { who: "Greg", speaker: 1, text: "Great." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn26S4.mp3"),
          options: ["At a parking lot.", "At a car repair shop.", "At a car wash."],
          correctAnswer: "At a car repair shop.",
          hint: "Bay two e chaves.",
          explanation: "Exato! Numa **oficina mecânica**.",
          correction: "A resposta é **At a car repair shop.**",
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
          say: "Your car will be ready by noon.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn26S5.mp3"),
          options: [
            "Your car will be ready by noon.",
            "Your car will be ready at noon.",
            "Your car won't be ready by noon.",
          ],
          correctAnswer: "Your car will be ready by noon.",
          hint: "Ouça will ou won't e a preposição.",
          explanation: "**By noon** = até o meio-dia.",
          correction: "You heard: **“Your car will be ready by noon.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to need to order the part.",
          real: "I'm gonna needa order the part.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn26S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn26S6R.mp3"),
          options: [
            "I'm going to order a new car.",
            "I need to order the part.",
            "I'm going to need to order the part.",
          ],
          correctAnswer: "I'm going to need to order the part.",
          reductions: [["going to", "gonna"], ["need to", "needa"]],
          hint: "Need to vira needa.",
          explanation: "**Order the part** = encomendar a peça.",
          correction: "You heard: **“I'm going to need to order the part.”**",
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

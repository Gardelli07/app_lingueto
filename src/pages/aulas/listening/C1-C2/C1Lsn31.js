import createLessonScreen from "../../LessonScreen";

// Idioms in context (C1-C2), aula 1 (Office gossip full of idioms). Set 7 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Margot quer dizer sobre o novo chefe?",
          lines: [
            { who: "Margot", speaker: 0, text: "The new boss? He's all bark and no bite." },
            { who: "Theo", speaker: 1, text: "So no need to panic?" },
            { who: "Margot", speaker: 0, text: "None. He'll make some noise, then forget about it." },
            { who: "Theo", speaker: 1, text: "Good to know." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn31S1.mp3"),
          options: [
            "He's very dangerous.",
            "He sounds tough but does nothing.",
            "He has a dog.",
            "He'll fire everyone.",
          ],
          correctAnswer: "He sounds tough but does nothing.",
          hint: "All bark and no bite.",
          explanation: "Isso! **Late, mas não morde**.",
          correction: "A resposta é **He sounds tough but does nothing.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I heard it through the grapevine.",
          transcript: "I heard it through the **grapevine**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn31S2.mp3"),
          options: ["grapevine", "grape", "great"],
          correctAnswer: "grapevine",
          hint: "Expressão: por boatos.",
          explanation: "**Through the grapevine** = por boatos.",
          correction: "You heard: “I heard it through the **grapevine**.”",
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
          say: "Should I spill the beans about the merger?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn31S3.mp3"),
          options: [
            "Beans are spilled.",
            "Yes, spill them on the floor.",
            "Merge the beans.",
            "Better keep it under wraps for now.",
          ],
          correctAnswer: "Better keep it under wraps for now.",
          hint: "Spill the beans = revelar o segredo.",
          explanation: "**Keep it under wraps** = manter em segredo.",
          correction: "The best reply is **“Better keep it under wraps for now.”**",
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
          question: "Qual é a situação?",
          lines: [
            { who: "Margot", speaker: 0, text: "Between you and me, Jake's on thin ice." },
            { who: "Theo", speaker: 1, text: "Again? What did he do this time?" },
            { who: "Margot", speaker: 0, text: "Missed another deadline. The boss is fed up." },
            { who: "Theo", speaker: 1, text: "Yikes." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn31S4.mp3"),
          options: [
            "Jake got promoted.",
            "They're going ice skating.",
            "A colleague is close to getting fired.",
            "The boss is on vacation.",
          ],
          correctAnswer: "A colleague is close to getting fired.",
          hint: "On thin ice e fed up.",
          explanation: "Isso! O Jake está **por um fio**.",
          correction: "A resposta é **A colleague is close to getting fired.**",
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
          say: "Let's not beat around the bush.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn31S5.mp3"),
          options: [
            "Let's not beat around the bush.",
            "Let's not beat around the bus.",
            "Let's not beat around the brush.",
            "Let's now beat around the bush.",
          ],
          correctAnswer: "Let's not beat around the bush.",
          hint: "Beat around the bush = enrolar.",
          explanation: "**Beat around the bush** = fazer rodeios.",
          correction: "You heard: **“Let's not beat around the bush.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "It's not going to be a piece of cake.",
          real: "It's not gonna be a piece of cake.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn31S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn31S6R.mp3"),
          options: [
            "It's not going to be a piece of cake.",
            "It's not going to be a piece of bread.",
            "It won't be a piece of cake.",
            "It's not going to be a peace of cake.",
          ],
          correctAnswer: "It's not going to be a piece of cake.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "**Piece of cake** = moleza.",
          correction: "You heard: **“It's not going to be a piece of cake.”**",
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

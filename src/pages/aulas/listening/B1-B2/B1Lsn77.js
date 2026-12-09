import createLessonScreen from "../../LessonScreen";

// Review (B1-B2), aula 2 (Work and money (sets 6–9)). Set 16 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o prazo do relatório?",
          lines: [
            { who: "Manager", speaker: 0, text: "When can you send me the report?" },
            { who: "Raj", speaker: 1, text: "Is Thursday OK?" },
            { who: "Manager", speaker: 0, text: "I need it Wednesday, end of day." },
            { who: "Raj", speaker: 1, text: "Wednesday it is." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn77S1.mp3"),
          options: ["Thursday.", "Wednesday, end of day.", "Wednesday morning."],
          correctAnswer: "Wednesday, end of day.",
          hint: "Ouça a gerente.",
          explanation: "Isso! **Wednesday, end of day**.",
          correction: "A resposta é **Wednesday, end of day.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The repair will take a couple of days.",
          transcript: "The repair will take a **couple** of days.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn77S2.mp3"),
          options: ["couple", "cupboard", "copy"],
          correctAnswer: "couple",
          hint: "A couple of = alguns, uns dois.",
          explanation: "**A couple of days** = uns dois dias.",
          correction: "You heard: “The repair will take a **couple** of days.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Agent",
          say: "I'm sorry, the system is down right now.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn77S3.mp3"),
          options: ["Down is good.", "I'm down.", "When should I call back?"],
          correctAnswer: "When should I call back?",
          hint: "O sistema caiu.",
          explanation: "Perguntar quando ligar de novo é prático.",
          correction: "The best reply is **“When should I call back?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Could you send me the file?",
          real: "Couldja send me the file?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn77S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn77S4R.mp3"),
          options: [
            "Could you send me the photo?",
            "Could you send me the file?",
            "Can you send me the file?",
          ],
          correctAnswer: "Could you send me the file?",
          reductions: [["could you", "couldja"]],
          hint: "Couldja = could you.",
          explanation: "Muito bem!",
          correction: "You heard: **“Could you send me the file?”**",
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
          say: "She's on a call right now.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn77S5.mp3"),
          options: [
            "She's on a call right now.",
            "She's on a car right now.",
            "She's on call right now.",
          ],
          correctAnswer: "She's on a call right now.",
          hint: "Ouça a ou sem artigo.",
          explanation: "**On a call** = numa ligação.",
          correction: "You heard: **“She's on a call right now.”**",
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
            { who: "Greg", speaker: 0, text: "You fixed it in an hour? Amazing." },
            { who: "Mechanic", speaker: 1, text: "It was just a loose wire." },
            { who: "Greg", speaker: 0, text: "How much do I owe you?" },
            { who: "Mechanic", speaker: 1, text: "Forty for the labor." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn77S6.mp3"),
          options: [
            "Greg's car broke down on the road.",
            "Greg is buying a car.",
            "Greg is picking up his repaired car.",
          ],
          correctAnswer: "Greg is picking up his repaired car.",
          hint: "Fixed it e how much do I owe.",
          explanation: "Isso! Ele está **buscando o carro consertado**.",
          correction: "A resposta é **Greg is picking up his repaired car.**",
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

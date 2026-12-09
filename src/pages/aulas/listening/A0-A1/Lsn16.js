import createLessonScreen from "../../LessonScreen";

// Shopping (A0-A1), aula 5 (Review of the set). Set 3 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Julia compra?",
          lines: [
            { who: "Julia", speaker: 0, text: "I'll take the red dress." },
            { who: "Clerk", speaker: 1, text: "Great choice! Anything else?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn16S1.mp3"),
          options: ["The red dress.", "The red shoes.", "The blue dress."],
          correctAnswer: "The red dress.",
          hint: "Ouça a cor e a roupa.",
          explanation: "Isso! **The red dress** = o vestido vermelho.",
          correction: "A resposta é **The red dress.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The store closes at nine.",
          transcript: "The store **closes** at nine.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn16S2.mp3"),
          options: ["clothes", "close", "closes"],
          correctAnswer: "closes",
          hint: "É o verbo de fechar.",
          explanation: "**Closes** = fecha.",
          correction: "You heard: “The store **closes** at nine.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Clerk",
          say: "Do you need a bag?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn16S3.mp3"),
          options: ["Yes, it's medium.", "No, thanks. I'm OK.", "I'm from Rio."],
          correctAnswer: "No, thanks. I'm OK.",
          hint: "Ele oferece uma sacola.",
          explanation: "**No, thanks** recusa com educação.",
          correction: "The best reply is **“No, thanks. I'm OK.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to try it on?",
          real: "D'you wanna try it on?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn16S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn16S4R.mp3"),
          options: [
            "Do you want to try it on?",
            "Do you want to buy it?",
            "Do you want to try one?",
          ],
          correctAnswer: "Do you want to try it on?",
          reductions: [["do you", "d'you"], ["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“Do you want to try it on?”**",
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
          say: "These boots are too small.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn16S5.mp3"),
          options: [
            "These boats are too small.",
            "These boots are too tall.",
            "These boots are too small.",
          ],
          correctAnswer: "These boots are too small.",
          hint: "É um calçado.",
          explanation: "**Boots** = botas.",
          correction: "You heard: **“These boots are too small.”**",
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
            { who: "Julia", speaker: 0, text: "Excuse me, where are the shoes?" },
            { who: "Clerk", speaker: 1, text: "Second floor, next to the elevator." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn16S6.mp3"),
          options: ["In a park.", "In a department store.", "In a café."],
          correctAnswer: "In a department store.",
          hint: "Andar, elevador e sapatos.",
          explanation: "Exato! Uma **loja de departamentos**.",
          correction: "A resposta é **In a department store.**",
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

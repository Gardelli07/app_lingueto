import createLessonScreen from "../../LessonScreen";

// Shopping (A0-A1), aula 1 (Buying clothes and sizes). Set 3 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que tamanho a Emma quer?",
          lines: [
            { who: "Clerk", speaker: 0, text: "Can I help you?" },
            { who: "Emma", speaker: 1, text: "Yes, do you have this shirt in a medium?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn12S1.mp3"),
          options: ["Small.", "Medium.", "Large."],
          correctAnswer: "Medium.",
          hint: "Ela diz o tamanho no final da frase.",
          explanation: "Isso! **Medium** = médio (M).",
          correction: "A resposta é **Medium.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The fitting room is over there.",
          transcript: "The **fitting** room is over there.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn12S2.mp3"),
          options: ["fitting", "fishing", "sitting"],
          correctAnswer: "fitting",
          hint: "É a sala onde você experimenta roupas.",
          explanation: "**Fitting room** = provador.",
          correction: "You heard: “The **fitting** room is over there.”",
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
          say: "How does it fit?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn12S3.mp3"),
          options: ["It's blue.", "It's at the mall.", "It's a little big."],
          correctAnswer: "It's a little big.",
          hint: "Ele quer saber se a roupa serviu.",
          explanation: "**It's a little big** = Está um pouco grande.",
          correction: "The best reply is **“It's a little big.”**",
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
            { who: "Clerk", speaker: 0, text: "These jeans are on sale today." },
            { who: "Emma", speaker: 1, text: "Great! Can I try them on?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn12S4.mp3"),
          options: ["In a restaurant.", "In a clothing store.", "In a hospital."],
          correctAnswer: "In a clothing store.",
          hint: "Jeans, promoção e experimentar.",
          explanation: "Exato! Uma **loja de roupas**.",
          correction: "A resposta é **In a clothing store.**",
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
          say: "Do you have it in black?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn12S5.mp3"),
          options: [
            "Do you have it in black?",
            "Do you have it in blue?",
            "Do you have a black one?",
          ],
          correctAnswer: "Do you have it in black?",
          hint: "Ouça a cor no final.",
          explanation: "**In black** = na cor preta.",
          correction: "You heard: **“Do you have it in black?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to take it.",
          real: "I'm gonna take it.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn12S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn12S6R.mp3"),
          options: ["I'm going to try it.", "I want to take it.", "I'm going to take it."],
          correctAnswer: "I'm going to take it.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Ótimo! **I'm gonna take it** = Vou levar.",
          correction: "You heard: **“I'm going to take it.”**",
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

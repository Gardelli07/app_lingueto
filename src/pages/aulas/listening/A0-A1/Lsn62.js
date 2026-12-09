import createLessonScreen from "../../LessonScreen";

// Supermarket & money (A0-A1), aula 1 (At the checkout (paper or plastic?)). Set 13 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o caixa pergunta?",
          lines: [
            { who: "Cashier", speaker: 0, text: "Paper or plastic?" },
            { who: "Rosa", speaker: 1, text: "Paper, please." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn62S1.mp3"),
          options: [
            "How she wants to pay.",
            "If she wants a receipt.",
            "What kind of bag she wants.",
          ],
          correctAnswer: "What kind of bag she wants.",
          hint: "Paper e plastic são tipos de sacola.",
          explanation: "Isso! Ele pergunta **qual sacola** ela quer.",
          correction: "A resposta é **What kind of bag she wants.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Do you have a rewards card?",
          transcript: "Do you have a rewards **card**?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn62S2.mp3"),
          options: ["cart", "card", "car"],
          correctAnswer: "card",
          hint: "É o cartão de fidelidade.",
          explanation: "**Rewards card** = cartão de pontos.",
          correction: "You heard: “Do you have a rewards **card**?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Cashier",
          say: "Did you find everything OK?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn62S3.mp3"),
          options: ["Yes, thanks.", "Yes, it's OK.", "I'm finding it."],
          correctAnswer: "Yes, thanks.",
          hint: "É uma pergunta padrão do caixa.",
          explanation: "**Yes, thanks** é a resposta normal.",
          correction: "The best reply is **“Yes, thanks.”**",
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
            { who: "Cashier", speaker: 0, text: "Next, please! Put your items here." },
            { who: "Rosa", speaker: 1, text: "Sure. Do you take credit cards?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn62S4.mp3"),
          options: ["At a bank.", "At a hotel.", "At a supermarket checkout."],
          correctAnswer: "At a supermarket checkout.",
          hint: "Itens, próximo e cartão de crédito.",
          explanation: "Exato! No **caixa do supermercado**.",
          correction: "A resposta é **At a supermarket checkout.**",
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
          say: "Your total is twenty-two forty.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn62S5.mp3"),
          options: [
            "Your total is twenty-two fourteen.",
            "Your total is twenty-two forty.",
            "Your total is twelve forty.",
          ],
          correctAnswer: "Your total is twenty-two forty.",
          hint: "Ouça o valor inteiro.",
          explanation: "**Twenty-two forty** = 22,40.",
          correction: "You heard: **“Your total is twenty-two forty.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want your receipt?",
          real: "D'you want your receipt?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn62S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn62S6R.mp3"),
          options: [
            "Do you want your receipt?",
            "Do you want a receipt?",
            "Did you want your receipt?",
          ],
          correctAnswer: "Do you want your receipt?",
          reductions: [["do you", "d'you"]],
          hint: "Do you vira uma palavra.",
          explanation: "Muito bem!",
          correction: "You heard: **“Do you want your receipt?”**",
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

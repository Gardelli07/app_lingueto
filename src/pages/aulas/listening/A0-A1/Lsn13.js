import createLessonScreen from "../../LessonScreen";

// Shopping (A0-A1), aula 2 (Prices and discounts). Set 3 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Everything is thirty percent off.",
          transcript: "Everything is **thirty** percent off.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn13S1.mp3"),
          options: ["thirty", "thirteen", "dirty"],
          correctAnswer: "thirty",
          hint: "É uma porcentagem de desconto alta.",
          explanation: "**Thirty percent off** = 30% de desconto.",
          correction: "You heard: “Everything is **thirty** percent off.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "These shoes are sixty dollars.",
          transcript: "These shoes are **sixty** dollars.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn13S2.mp3"),
          options: ["sixteen", "city", "sixty"],
          correctAnswer: "sixty",
          hint: "Ty no final: dezenas.",
          explanation: "**Sixty** = sessenta.",
          correction: "You heard: “These shoes are **sixty** dollars.”",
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
          say: "It's nineteen ninety-nine.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn13S3.mp3"),
          options: [
            "It's ninety-nine ninety.",
            "It's nineteen ninety-nine.",
            "It's nineteen ninety.",
          ],
          correctAnswer: "It's nineteen ninety-nine.",
          hint: "É um preço com centavos.",
          explanation: "**Nineteen ninety-nine** = 19,99.",
          correction: "You heard: **“It's nineteen ninety-nine.”**",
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
          say: "Buy one, get one free.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn13S4.mp3"),
          options: [
            "Buy one, get one free.",
            "Buy one, get one three.",
            "Buy one, give one free.",
          ],
          correctAnswer: "Buy one, get one free.",
          hint: "É uma promoção famosa.",
          explanation: "**Buy one, get one free** = Compre um e leve outro grátis.",
          correction: "You heard: **“Buy one, get one free.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto custa o casaco agora?",
          lines: [
            { who: "Emma", speaker: 0, text: "How much is this jacket?" },
            { who: "Clerk", speaker: 1, text: "It was eighty, but today it's forty." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn13S5.mp3"),
          options: ["Eighty dollars.", "Fourteen dollars.", "Forty dollars."],
          correctAnswer: "Forty dollars.",
          hint: "O preço de hoje vem depois de but today.",
          explanation: "Isso! Era 80, mas **hoje custa 40**.",
          correction: "A resposta é **Forty dollars.**",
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
          say: "Cash or card?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn13S6.mp3"),
          options: ["Medium, please.", "Card, please.", "It's forty."],
          correctAnswer: "Card, please.",
          hint: "Ele quer saber como você vai pagar.",
          explanation: "**Card** = cartão. **Cash** = dinheiro.",
          correction: "The best reply is **“Card, please.”**",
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

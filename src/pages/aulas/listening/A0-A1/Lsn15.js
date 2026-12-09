import createLessonScreen from "../../LessonScreen";

// Shopping (A0-A1), aula 4 (Returning a product). Set 3 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "O que o cliente quer fazer?",
          lines: [
            { who: "Max", speaker: 0, text: "Hi. I want to return these headphones. They don't work." },
            { who: "Clerk", speaker: 1, text: "OK. Do you have the receipt?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn15S1.mp3"),
          options: ["Buy new headphones.", "Return a product.", "Fix his phone."],
          correctAnswer: "Return a product.",
          hint: "Ele usa o verbo return.",
          explanation: "Isso! Ele quer **devolver** um produto.",
          correction: "A resposta é **Return a product.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o problema dos fones?",
          lines: [
            { who: "Max", speaker: 0, text: "Hi. I want to return these headphones. They don't work." },
            { who: "Clerk", speaker: 1, text: "OK. Do you have the receipt?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn15S2.mp3"),
          options: ["They don't work.", "They are too big.", "They are the wrong color."],
          correctAnswer: "They don't work.",
          hint: "Ele explica logo depois de headphones.",
          explanation: "Isso! **They don't work** = Não funcionam.",
          correction: "A resposta é **They don't work.**",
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
          say: "Do you have the receipt?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn15S3.mp3"),
          options: ["No, I'm fine.", "It's blue.", "Yes, here it is."],
          correctAnswer: "Yes, here it is.",
          hint: "Receipt é o comprovante de compra.",
          explanation: "**Here it is** = Aqui está.",
          correction: "The best reply is **“Yes, here it is.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Do you have the receipt?",
          transcript: "Do you have the **receipt**?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn15S4.mp3"),
          options: ["recipe", "receipt", "ready"],
          correctAnswer: "receipt",
          hint: "É o papel que prova a compra.",
          explanation: "**Receipt** = recibo, nota fiscal.",
          correction: "You heard: “Do you have the **receipt**?”",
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
          say: "I want my money back.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn15S5.mp3"),
          options: ["I want my money back.", "I want my mommy back.", "I want my money bag."],
          correctAnswer: "I want my money back.",
          hint: "Ele quer o dinheiro de volta.",
          explanation: "**Money back** = dinheiro de volta.",
          correction: "You heard: **“I want my money back.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I don't know where it is.",
          real: "I dunno where it is.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn15S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn15S6R.mp3"),
          options: [
            "I don't know what it is.",
            "I know where it is.",
            "I don't know where it is.",
          ],
          correctAnswer: "I don't know where it is.",
          reductions: [["don't know", "dunno"]],
          hint: "Don't know vira dunno.",
          explanation: "**Dunno** = don't know.",
          correction: "You heard: **“I don't know where it is.”**",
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

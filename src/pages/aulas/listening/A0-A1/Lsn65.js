import createLessonScreen from "../../LessonScreen";

// Supermarket & money (A0-A1), aula 4 (At the bank). Set 13 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Onde eles estão?",
          lines: [
            { who: "Teller", speaker: 0, text: "Good morning. How can I help you?" },
            { who: "Rosa", speaker: 1, text: "I want to open a savings account." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn65S1.mp3"),
          options: ["At a supermarket.", "At a school.", "At a bank."],
          correctAnswer: "At a bank.",
          hint: "Savings account é uma conta de poupança.",
          explanation: "Exato! No **banco**.",
          correction: "A resposta é **At a bank.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que tipo de conta a Rosa quer?",
          lines: [
            { who: "Teller", speaker: 0, text: "Good morning. How can I help you?" },
            { who: "Rosa", speaker: 1, text: "I want to open a savings account." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn65S2.mp3"),
          options: ["A checking account.", "A savings account.", "A business account."],
          correctAnswer: "A savings account.",
          hint: "Ouça a palavra antes de account.",
          explanation: "Isso! **Savings account** = conta poupança.",
          correction: "A resposta é **A savings account.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Teller",
          say: "Can I see your ID?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn65S3.mp3"),
          options: ["Sure, here it is.", "I see it.", "Yes, it's a bank."],
          correctAnswer: "Sure, here it is.",
          hint: "Ela pede um documento.",
          explanation: "**Sure, here it is** = Claro, aqui está.",
          correction: "The best reply is **“Sure, here it is.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please sign here.",
          transcript: "Please **sign** here.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn65S4.mp3"),
          options: ["sing", "sigh", "sign"],
          correctAnswer: "sign",
          hint: "É o pedido para assinar.",
          explanation: "**Sign here** = assine aqui.",
          correction: "You heard: “Please **sign** here.”",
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
          say: "The ATM is outside.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn65S5.mp3"),
          options: ["The ATM is inside.", "The ATM is outside.", "The ATM is out of order."],
          correctAnswer: "The ATM is outside.",
          hint: "ATM é o caixa eletrônico.",
          explanation: "**ATM** = caixa eletrônico.",
          correction: "You heard: **“The ATM is outside.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You've got to fill out this form.",
          real: "You gotta fill out this form.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn65S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn65S6R.mp3"),
          options: [
            "You've got to fill out this form.",
            "You've got this form.",
            "You want to fill out this form.",
          ],
          correctAnswer: "You've got to fill out this form.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "**Fill out** = preencher.",
          correction: "You heard: **“You've got to fill out this form.”**",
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

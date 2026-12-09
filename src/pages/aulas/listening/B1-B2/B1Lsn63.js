import createLessonScreen from "../../LessonScreen";

// Restaurants & complaints (B1-B2), aula 3 (Splitting the bill and the tip). Set 13 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The total is ninety-six dollars.",
          transcript: "The total is **ninety**-six dollars.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn63S1.mp3"),
          options: ["ninety", "nineteen", "ninth"],
          correctAnswer: "ninety",
          hint: "Ty no final.",
          explanation: "**Ninety-six** = 96.",
          correction: "You heard: “The total is **ninety**-six dollars.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's leave a twenty percent tip.",
          transcript: "Let's leave a **twenty** percent tip.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn63S2.mp3"),
          options: ["twelve", "plenty", "twenty"],
          correctAnswer: "twenty",
          hint: "É a porcentagem da gorjeta.",
          explanation: "**Twenty percent tip** = gorjeta de 20%.",
          correction: "You heard: “Let's leave a **twenty** percent tip.”",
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
          say: "That's thirty-two each.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn63S3.mp3"),
          options: [
            "That's thirty-two each way.",
            "That's thirty-two each.",
            "That's twenty-two each.",
          ],
          correctAnswer: "That's thirty-two each.",
          hint: "Ouça o número.",
          explanation: "**Thirty-two each** = 32 cada.",
          correction: "You heard: **“That's thirty-two each.”**",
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
          say: "Can we get separate checks?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn63S4.mp3"),
          options: [
            "Can we get separate checks?",
            "Can we get separate chairs?",
            "Can we get the separate check?",
          ],
          correctAnswer: "Can we get separate checks?",
          hint: "Separate checks = contas separadas.",
          explanation: "**Separate checks** = contas separadas.",
          correction: "You heard: **“Can we get separate checks?”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto cada um vai pagar?",
          lines: [
            { who: "Chloe", speaker: 0, text: "The bill is a hundred and twenty with tip." },
            { who: "Tom", speaker: 1, text: "There are four of us, so..." },
            { who: "Chloe", speaker: 0, text: "Thirty each." },
            { who: "Tom", speaker: 1, text: "Easy." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn63S5.mp3"),
          options: ["$40 each.", "$120 each.", "$30 each."],
          correctAnswer: "$30 each.",
          hint: "Faça a conta ou ouça a Chloe.",
          explanation: "Isso! 120 dividido por 4 = **30 cada**.",
          correction: "A resposta é **$30 each.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Tom",
          say: "I'll get this one.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn63S6.mp3"),
          options: ["This one is mine.", "Thanks! I'll get the next one.", "Get is a verb."],
          correctAnswer: "Thanks! I'll get the next one.",
          hint: "Ele vai pagar a conta.",
          explanation: "**I'll get the next one** = a próxima é minha.",
          correction: "The best reply is **“Thanks! I'll get the next one.”**",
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

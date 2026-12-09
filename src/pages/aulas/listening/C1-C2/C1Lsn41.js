import createLessonScreen from "../../LessonScreen";

// Legal & contracts (C1-C2), aula 1 (Reviewing a lease). Set 9 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual cláusula preocupa o Marcus?",
          lines: [
            { who: "Lawyer", speaker: 0, text: "Clause twelve says the landlord can raise the rent by up to ten percent annually." },
            { who: "Marcus", speaker: 1, text: "Up to ten? That's steep." },
            { who: "Lawyer", speaker: 0, text: "It's negotiable. Most landlords will accept five." },
            { who: "Marcus", speaker: 1, text: "Then let's push for five." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn41S1.mp3"),
          options: [
            "The annual rent increase.",
            "The pet policy.",
            "The parking fee.",
            "The deposit.",
          ],
          correctAnswer: "The annual rent increase.",
          hint: "Raise the rent.",
          explanation: "Isso! **O reajuste anual do aluguel**.",
          correction: "A resposta é **The annual rent increase.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "This clause is a red flag.",
          transcript: "This clause is a red **flag**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn41S2.mp3"),
          options: ["flag", "flog", "flat"],
          correctAnswer: "flag",
          hint: "Red flag = sinal de alerta.",
          explanation: "**Red flag** = sinal de alerta.",
          correction: "You heard: “This clause is a red **flag**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lawyer",
          say: "Do you want me to redline the contract?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn41S3.mp3"),
          options: [
            "Red is a color.",
            "Yes, please mark everything that seems unfair.",
            "Lines are drawn.",
            "I'll sign it now.",
          ],
          correctAnswer: "Yes, please mark everything that seems unfair.",
          hint: "Redline = marcar alterações.",
          explanation: "Pedir marcação do que é injusto é o certo.",
          correction: "The best reply is **“Yes, please mark everything that seems unfair.”**",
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
            { who: "Lawyer", speaker: 0, text: "Before you sign, read section four carefully." },
            { who: "Marcus", speaker: 1, text: "What's in it?" },
            { who: "Lawyer", speaker: 0, text: "You'd be liable for all repairs, even structural ones." },
            { who: "Marcus", speaker: 1, text: "That's absurd." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn41S4.mp3"),
          options: [
            "Marcus is buying a car.",
            "Marcus is being sued.",
            "A lawyer is warning about a contract clause.",
            "They're in court.",
          ],
          correctAnswer: "A lawyer is warning about a contract clause.",
          hint: "Before you sign e liable.",
          explanation: "Isso! O advogado **alerta sobre uma cláusula**.",
          correction: "A resposta é **A lawyer is warning about a contract clause.**",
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
          say: "The tenant shall be liable for damages.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn41S5.mp3"),
          options: [
            "The tenant shall be liable for images.",
            "The tenant shall be reliable for damages.",
            "The tenant will not be liable for damages.",
            "The tenant shall be liable for damages.",
          ],
          correctAnswer: "The tenant shall be liable for damages.",
          hint: "Liable = responsável.",
          explanation: "**Liable for damages** = responsável por danos.",
          correction: "You heard: **“The tenant shall be liable for damages.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to want to read the fine print.",
          real: "You're gonna wanna read the fine print.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn41S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn41S6R.mp3"),
          options: [
            "You're going to want to read the find print.",
            "You want to read the fine print.",
            "You're going to want to read the fine print.",
            "You're going to read the fine print.",
          ],
          correctAnswer: "You're going to want to read the fine print.",
          reductions: [["going to", "gonna"], ["want to", "wanna"]],
          hint: "Gonna wanna.",
          explanation: "**Fine print** = letras miúdas.",
          correction: "You heard: **“You're going to want to read the fine print.”**",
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

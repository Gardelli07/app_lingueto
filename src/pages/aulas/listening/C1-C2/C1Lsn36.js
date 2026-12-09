import createLessonScreen from "../../LessonScreen";

// Presenting & pitching (C1-C2), aula 1 (The startup pitch). Set 8 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual problema a startup resolve?",
          lines: [
            { who: "Founder", speaker: 0, text: "Every year, restaurants throw away tons of good food." },
            { who: "Investor", speaker: 1, text: "And your solution?" },
            { who: "Founder", speaker: 0, text: "An app that sells surplus meals at sixty percent off, an hour before closing." },
            { who: "Investor", speaker: 1, text: "Interesting." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn36S1.mp3"),
          options: [
            "Slow delivery.",
            "Restaurant food waste.",
            "Expensive rent.",
            "Lack of chefs.",
          ],
          correctAnswer: "Restaurant food waste.",
          hint: "Throw away good food.",
          explanation: "Isso! **Desperdício de comida**.",
          correction: "A resposta é **Restaurant food waste.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We're looking to raise two million.",
          transcript: "We're looking to **raise** two million.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn36S2.mp3"),
          options: ["rays", "rice", "raise"],
          correctAnswer: "raise",
          hint: "Raise = captar.",
          explanation: "**Raise two million** = captar 2 milhões.",
          correction: "You heard: “We're looking to **raise** two million.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Investor",
          say: "Who are your competitors?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn36S3.mp3"),
          options: [
            "Competitors compete.",
            "Nobody, we're perfect.",
            "There are two, but we're the only ones with restaurant partnerships at scale.",
            "I compete.",
          ],
          correctAnswer: "There are two, but we're the only ones with restaurant partnerships at scale.",
          hint: "Ele quer saber da concorrência.",
          explanation: "Reconhecer e diferenciar é a resposta ideal.",
          correction: "The best reply is **“There are two, but we're the only ones with restaurant partnerships at scale.”**",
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
          question: "Qual é a reação dos investidores?",
          lines: [
            { who: "Investor", speaker: 0, text: "Your traction is impressive." },
            { who: "Founder", speaker: 1, text: "Thank you." },
            { who: "Investor", speaker: 0, text: "Let's set up a follow-up meeting with my partners." },
            { who: "Founder", speaker: 1, text: "Absolutely." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn36S4.mp3"),
          options: [
            "They rejected the idea.",
            "They're bored.",
            "They want to buy the company today.",
            "Positive; they want to continue talks.",
          ],
          correctAnswer: "Positive; they want to continue talks.",
          hint: "Follow-up meeting.",
          explanation: "Isso! **Positiva**: querem continuar a conversa.",
          correction: "A resposta é **Positive; they want to continue talks.**",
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
          say: "We're already profitable in two cities.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn36S5.mp3"),
          options: [
            "We're already profitable in two cities.",
            "We're already profitable in ten cities.",
            "We're almost profitable in two cities.",
            "We were already profitable in two cities.",
          ],
          correctAnswer: "We're already profitable in two cities.",
          hint: "Ouça already e o número.",
          explanation: "**Profitable** = lucrativo.",
          correction: "You heard: **“We're already profitable in two cities.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to expand to Europe next year.",
          real: "We're gonna expand ta Europe next year.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn36S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn36S6R.mp3"),
          options: [
            "We're going to expand to Asia next year.",
            "We expanded to Europe last year.",
            "We're going to expand in Europe this year.",
            "We're going to expand to Europe next year.",
          ],
          correctAnswer: "We're going to expand to Europe next year.",
          reductions: [["going to", "gonna"], ["to Europe", "ta Europe"]],
          hint: "Gonna, ta.",
          explanation: "Muito bem!",
          correction: "You heard: **“We're going to expand to Europe next year.”**",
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

import createLessonScreen from "../../LessonScreen";

// Presenting & pitching (C1-C2), aula 5 (Review of the set). Set 8 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual foi o resultado do pitch?",
          lines: [
            { who: "Founder", speaker: 0, text: "So? What did they say?" },
            { who: "Co-founder", speaker: 1, text: "They passed. Too early for them." },
            { who: "Founder", speaker: 0, text: "Ugh." },
            { who: "Co-founder", speaker: 1, text: "But they want to see us again in six months." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn40S1.mp3"),
          options: [
            "They passed but want to see them later.",
            "They invested.",
            "They insulted them.",
            "They want to meet tomorrow.",
          ],
          correctAnswer: "They passed but want to see them later.",
          hint: "Passed e see us again.",
          explanation: "Isso! **Recusaram por agora**, mas querem rever.",
          correction: "A resposta é **They passed but want to see them later.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "They passed on the deal.",
          transcript: "They **passed** on the deal.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn40S2.mp3"),
          options: ["past", "passed", "paused"],
          correctAnswer: "passed",
          hint: "Pass on = recusar.",
          explanation: "**Passed on** = recusaram.",
          correction: "You heard: “They **passed** on the deal.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Co-founder",
          say: "Maybe the idea isn't good enough.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn40S3.mp3"),
          options: [
            "Yes, it's bad.",
            "Good enough is enough.",
            "Every investor said no to Airbnb too. Keep going.",
            "Maybe.",
          ],
          correctAnswer: "Every investor said no to Airbnb too. Keep going.",
          hint: "Ela está desanimada.",
          explanation: "Encorajar com um exemplo é a resposta certa.",
          correction: "The best reply is **“Every investor said no to Airbnb too. Keep going.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We should have practiced more.",
          real: "We shoulda practiced more.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn40S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn40S4R.mp3"),
          options: [
            "We should practice more.",
            "We should have practiced more.",
            "We could have practiced more.",
            "We should have prepared more.",
          ],
          correctAnswer: "We should have practiced more.",
          reductions: [["should have", "shoulda"]],
          hint: "Shoulda.",
          explanation: "Muito bem!",
          correction: "You heard: **“We should have practiced more.”**",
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
          say: "Let's circle back after the holidays.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn40S5.mp3"),
          options: [
            "Let's circle back after the hollow days.",
            "Let's cycle back after the holidays.",
            "Let's circle back before the holidays.",
            "Let's circle back after the holidays.",
          ],
          correctAnswer: "Let's circle back after the holidays.",
          hint: "Ouça a preposição.",
          explanation: "**Circle back** = retomar.",
          correction: "You heard: **“Let's circle back after the holidays.”**",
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
            { who: "Investor", speaker: 0, text: "We'd like to lead your seed round." },
            { who: "Founder", speaker: 1, text: "Are you serious?" },
            { who: "Investor", speaker: 0, text: "Term sheet's coming tonight." },
            { who: "Founder", speaker: 1, text: "Thank you!" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn40S6.mp3"),
          options: [
            "The startup is closing.",
            "The founder is being fired.",
            "They're negotiating a lease.",
            "An investor is offering to invest.",
          ],
          correctAnswer: "An investor is offering to invest.",
          hint: "Lead your seed round e term sheet.",
          explanation: "Isso! Um investidor **quer liderar a rodada**.",
          correction: "A resposta é **An investor is offering to invest.**",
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

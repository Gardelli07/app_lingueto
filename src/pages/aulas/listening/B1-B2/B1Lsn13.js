import createLessonScreen from "../../LessonScreen";

// Travel problems (B1-B2), aula 3 (The frustrated traveler). Set 3 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Nick está?",
          lines: [
            { who: "Agent", speaker: 0, text: "Your bag is in Chicago." },
            { who: "Nick", speaker: 1, text: "Chicago? I'm in Miami! How did that happen?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn13S1.mp3"),
          options: ["Relieved.", "Amused.", "Frustrated."],
          correctAnswer: "Frustrated.",
          hint: "Ouça o tom das perguntas dele.",
          explanation: "Isso! Ele está **frustrado**.",
          correction: "A resposta é **Frustrated.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Kim quer dizer?",
          lines: [
            { who: "Nick", speaker: 0, text: "They said the delay is only six hours." },
            { who: "Kim", speaker: 1, text: "Oh, only six hours. That's nothing." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn13S2.mp3"),
          options: ["Six hours is short.", "Six hours is a long delay.", "She likes waiting."],
          correctAnswer: "Six hours is a long delay.",
          hint: "Only e nothing com ironia.",
          explanation: "Isso! Ela acha **seis horas muito tempo**.",
          correction: "A resposta é **Six hours is a long delay.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a atendente lida com a situação?",
          lines: [
            { who: "Nick", speaker: 0, text: "This is unacceptable!" },
            { who: "Agent", speaker: 1, text: "I completely understand, sir. Let me find a solution for you." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn13S3.mp3"),
          options: ["She stays calm and helpful.", "She gets angry too.", "She ignores him."],
          correctAnswer: "She stays calm and helpful.",
          hint: "Ouça o tom e as palavras dela.",
          explanation: "Isso! Ela **mantém a calma**.",
          correction: "A resposta é **She stays calm and helpful.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Agent",
          say: "We're really sorry. Here's a meal voucher.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn13S4.mp3"),
          options: [
            "I'm sorry too, thanks.",
            "A voucher is a meal.",
            "Thanks, I appreciate it.",
          ],
          correctAnswer: "Thanks, I appreciate it.",
          hint: "Ela oferece uma compensação.",
          explanation: "**I appreciate it** = agradeço.",
          correction: "The best reply is **“Thanks, I appreciate it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Kim",
          say: "I just want to sleep.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn13S5.mp3"),
          options: [
            "Great, let's go dancing!",
            "Me too. Let's find a quiet corner.",
            "Sleep is a verb.",
          ],
          correctAnswer: "Me too. Let's find a quiet corner.",
          hint: "Ela está exausta.",
          explanation: "Concordar e propor uma solução combina.",
          correction: "The best reply is **“Me too. Let's find a quiet corner.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I should have taken the train.",
          real: "I shoulda taken the train.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn13S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn13S6R.mp3"),
          options: [
            "I should have taken the train.",
            "I should take the train.",
            "I could have taken the train.",
          ],
          correctAnswer: "I should have taken the train.",
          reductions: [["should have", "shoulda"]],
          hint: "Should have vira shoulda.",
          explanation: "**Shoulda** = deveria ter.",
          correction: "You heard: **“I should have taken the train.”**",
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

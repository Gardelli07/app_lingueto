import createLessonScreen from "../../LessonScreen";

// Podcasts & interviews (C1-C2), aula 5 (Review of the set). Set 3 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a convidada mudou de carreira?",
          lines: [
            { who: "Host", speaker: 0, text: "You left a law career to become a chef. Why?" },
            { who: "Nora", speaker: 1, text: "I was successful, but I dreaded Mondays. In the kitchen, I lose track of time." },
            { who: "Host", speaker: 0, text: "So it's about flow." },
            { who: "Nora", speaker: 1, text: "Exactly." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn15S1.mp3"),
          options: [
            "She was fired from law.",
            "She felt more engaged cooking.",
            "Cooking pays more.",
            "Her family owns a restaurant.",
          ],
          correctAnswer: "She felt more engaged cooking.",
          hint: "I dreaded Mondays / I lose track of time.",
          explanation: "Isso! Na cozinha ela fica **totalmente envolvida**.",
          correction: "A resposta é **She felt more engaged cooking.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I dreaded Mondays.",
          transcript: "I **dreaded** Mondays.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn15S2.mp3"),
          options: ["dreamed", "treaded", "dreaded"],
          correctAnswer: "dreaded",
          hint: "Quer dizer temer.",
          explanation: "**Dreaded** = temia.",
          correction: "You heard: “I **dreaded** Mondays.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Host",
          say: "Any regrets?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn15S3.mp3"),
          options: [
            "Regrets are many.",
            "I regret nothing about regrets.",
            "Yes, any.",
            "Only that I didn't do it sooner.",
          ],
          correctAnswer: "Only that I didn't do it sooner.",
          hint: "Ele pergunta se ela se arrepende.",
          explanation: "Resposta curta e memorável.",
          correction: "The best reply is **“Only that I didn't do it sooner.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I should have done it years ago.",
          real: "I shoulda done it years ago.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn15S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn15S4R.mp3"),
          options: [
            "I should have done it years ago.",
            "I should do it years ago.",
            "I could have done it years ago.",
            "I should have done it ages ago.",
          ],
          correctAnswer: "I should have done it years ago.",
          reductions: [["should have", "shoulda"]],
          hint: "Shoulda.",
          explanation: "Muito bem!",
          correction: "You heard: **“I should have done it years ago.”**",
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
          say: "She's a household name now.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn15S5.mp3"),
          options: [
            "She's a household game now.",
            "She's a household name now.",
            "She's a whole house name now.",
            "She was a household name.",
          ],
          correctAnswer: "She's a household name now.",
          hint: "Household name = pessoa famosa.",
          explanation: "**Household name** = nome conhecido de todos.",
          correction: "You heard: **“She's a household name now.”**",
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
            { who: "Host", speaker: 0, text: "And we're back. Our next caller is Jim from Ohio. Jim, you're on the air." },
            { who: "Jim", speaker: 1, text: "Hi! Big fan. I have a question for your guest." },
            { who: "Host", speaker: 0, text: "Go ahead." },
            { who: "Jim", speaker: 1, text: "How do I convince my boss?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn15S6.mp3"),
          options: [
            "A listener is calling in live.",
            "The host is interviewing Jim's boss.",
            "The episode is ending.",
            "Jim is the new host.",
          ],
          correctAnswer: "A listener is calling in live.",
          hint: "Caller e you're on the air.",
          explanation: "Isso! Um **ouvinte ligando ao vivo**.",
          correction: "A resposta é **A listener is calling in live.**",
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

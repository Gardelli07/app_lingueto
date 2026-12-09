import createLessonScreen from "../../LessonScreen";

// Final review (C1-C2), aula 2 (Opinions, humor and idioms (sets 5–7)). Set 16 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Margot quer dizer?",
          lines: [
            { who: "Theo", speaker: 0, text: "I finally fixed the printer!" },
            { who: "Margot", speaker: 1, text: "Alert the press." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn77S1.mp3"),
          options: [
            "She wants to call reporters.",
            "She's impressed.",
            "The printer is broken.",
            "She's teasing him.",
          ],
          correctAnswer: "She's teasing him.",
          hint: "Alert the press com tom seco.",
          explanation: "Isso! Ela está **zoando** com ele.",
          correction: "A resposta é **She's teasing him.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's not beat around the bush.",
          transcript: "Let's not beat around the **bush**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn77S2.mp3"),
          options: ["bush", "bus", "push"],
          correctAnswer: "bush",
          hint: "Beat around the bush = enrolar.",
          explanation: "**Beat around the bush** = fazer rodeios.",
          correction: "You heard: “Let's not beat around the **bush**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Dan",
          say: "Oh sure, because that worked so well last time.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn77S3.mp3"),
          options: [
            "It worked well!",
            "Fair. Let's try something different this time.",
            "Last time was good.",
            "Sure.",
          ],
          correctAnswer: "Fair. Let's try something different this time.",
          hint: "Ele ironiza uma ideia antiga.",
          explanation: "Reconhecer e propor algo novo.",
          correction: "The best reply is **“Fair. Let's try something different this time.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You've got to be kidding me.",
          real: "You gotta be kiddin' me.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn77S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn77S4R.mp3"),
          options: [
            "You've got to be kidding me.",
            "You've got to be kidding him.",
            "You have to be kind to me.",
            "You got to be kidding me.",
          ],
          correctAnswer: "You've got to be kidding me.",
          reductions: [["you've got to", "you gotta"], ["kidding", "kiddin'"]],
          hint: "Gotta kiddin'.",
          explanation: "Muito bem!",
          correction: "You heard: **“You've got to be kidding me.”**",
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
          say: "That's the last straw.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn77S5.mp3"),
          options: [
            "That's the last draw.",
            "That's the last straw, Ron.",
            "That's the last straw.",
            "That was the last straw.",
          ],
          correctAnswer: "That's the last straw.",
          hint: "Last straw = a gota d'água.",
          explanation: "**The last straw** = a gota d'água.",
          correction: "You heard: **“That's the last straw.”**",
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
            { who: "Elena", speaker: 0, text: "OK, I concede. You were right." },
            { who: "Dan", speaker: 1, text: "Could you say that again? Slower? I want to record it." },
            { who: "Elena", speaker: 0, text: "Don't push it." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn77S6.mp3"),
          options: [
            "A serious fight.",
            "A business meeting.",
            "Playful banter after an argument.",
            "A breakup.",
          ],
          correctAnswer: "Playful banter after an argument.",
          hint: "I concede e don't push it.",
          explanation: "Isso! **Brincadeira** depois de uma discussão.",
          correction: "A resposta é **Playful banter after an argument.**",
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

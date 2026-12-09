import createLessonScreen from "../../LessonScreen";

// Dating (B1-B2), aula 3 (Interested vs not interested). Set 7 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A Jess parece interessada?",
          lines: [
            { who: "Ryan", speaker: 0, text: "Would you like to go to a concert next Saturday?" },
            { who: "Jess", speaker: 1, text: "I'd love to! Who's playing?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn33S1.mp3"),
          options: ["Yes, very interested.", "No, not interested.", "She's not sure."],
          correctAnswer: "Yes, very interested.",
          hint: "Ouça o tom e I'd love to.",
          explanation: "Isso! Ela está **muito interessada**.",
          correction: "A resposta é **Yes, very interested.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A Megan parece interessada?",
          lines: [
            { who: "Tom", speaker: 0, text: "Want to get dinner on Friday?" },
            { who: "Megan", speaker: 1, text: "Oh... um... I'm kind of busy this week. Maybe some other time." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn33S2.mp3"),
          options: ["Very interested.", "Excited.", "Probably not interested."],
          correctAnswer: "Probably not interested.",
          hint: "Hesitação e maybe some other time.",
          explanation: "Isso! É um **não educado**.",
          correction: "A resposta é **Probably not interested.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Jess quer dizer?",
          lines: [
            { who: "Ryan", speaker: 0, text: "I'm sorry I'm an hour late." },
            { who: "Jess", speaker: 1, text: "Oh, don't worry. I love waiting alone." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn33S3.mp3"),
          options: [
            "She enjoys waiting.",
            "She's upset about waiting.",
            "She's not upset at all.",
          ],
          correctAnswer: "She's upset about waiting.",
          hint: "I love waiting alone com ironia.",
          explanation: "Isso! Ela está **chateada**.",
          correction: "A resposta é **She's upset about waiting.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Jess",
          say: "I had a great time tonight.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn33S4.mp3"),
          options: ["Me too. Can I see you again?", "I had a time.", "Tonight is late."],
          correctAnswer: "Me too. Can I see you again?",
          hint: "Ela está demonstrando interesse.",
          explanation: "Retribuir e propor outro encontro combina.",
          correction: "The best reply is **“Me too. Can I see you again?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Megan",
          say: "Yeah, it was fine.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn33S5.mp3"),
          options: ["Great! Let's get married!", "Fine is a word.", "OK... well, take care."],
          correctAnswer: "OK... well, take care.",
          hint: "Ela não parece animada.",
          explanation: "Aceitar o sinal com educação é o certo.",
          correction: "The best reply is **“OK... well, take care.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Maybe some other time.",
          transcript: "**Maybe** some other time.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn33S6.mp3"),
          options: ["Baby", "Maybe", "May"],
          correctAnswer: "Maybe",
          hint: "É o talvez.",
          explanation: "**Maybe some other time** = quem sabe outro dia (um não educado).",
          correction: "You heard: “**Maybe** some other time.”",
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

import createLessonScreen from "../../LessonScreen";

// Weekend plans (A0-A1), aula 5 (Review of the set). Set 11 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Onde é a festa?",
          lines: [
            { who: "Megan", speaker: 0, text: "The party is at Kim's house." },
            { who: "Leo", speaker: 1, text: "Cool. What's the address?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn56S1.mp3"),
          options: ["At Megan's house.", "At a club.", "At Kim's house."],
          correctAnswer: "At Kim's house.",
          hint: "Ouça o nome da pessoa.",
          explanation: "Isso! **At Kim's house**.",
          correction: "A resposta é **At Kim's house.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Bring your swimsuit.",
          transcript: "Bring your **swimsuit**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn56S2.mp3"),
          options: ["sweet", "swimsuit", "suit"],
          correctAnswer: "swimsuit",
          hint: "É a roupa de banho.",
          explanation: "**Swimsuit** = roupa de banho.",
          correction: "You heard: “Bring your **swimsuit**.”",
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
          say: "Do you want to come with us?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn56S3.mp3"),
          options: ["I'd love to!", "I come with us.", "It's Saturday."],
          correctAnswer: "I'd love to!",
          hint: "Ela faz um convite.",
          explanation: "**I'd love to!** = Adoraria!",
          correction: "The best reply is **“I'd love to!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to go home now.",
          real: "I gotta go home now.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn56S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn56S4R.mp3"),
          options: [
            "I've got a home now.",
            "I want to go home now.",
            "I've got to go home now.",
          ],
          correctAnswer: "I've got to go home now.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "Muito bem!",
          correction: "You heard: **“I've got to go home now.”**",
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
          say: "The park opens at nine.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn56S5.mp3"),
          options: [
            "The park closes at nine.",
            "The park opens at nine.",
            "The park opens at five.",
          ],
          correctAnswer: "The park opens at nine.",
          hint: "Ouça o verbo e o horário.",
          explanation: "**Opens at nine** = abre às nove.",
          correction: "You heard: **“The park opens at nine.”**",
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
            { who: "Leo", speaker: 0, text: "Happy birthday, Megan!" },
            { who: "Megan", speaker: 1, text: "Thank you! Come in, the cake is on the table." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn56S6.mp3"),
          options: ["It's Megan's birthday.", "It's Leo's birthday.", "They're at a bakery."],
          correctAnswer: "It's Megan's birthday.",
          hint: "Happy birthday dá a pista.",
          explanation: "Isso! É o **aniversário da Megan**.",
          correction: "A resposta é **It's Megan's birthday.**",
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

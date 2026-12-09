import createLessonScreen from "../../LessonScreen";

// Free time & sports (A0-A1), aula 5 (Review of the set). Set 14 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que esporte a Megan pratica?",
          lines: [
            { who: "Joe", speaker: 0, text: "Do you play any sports?" },
            { who: "Megan", speaker: 1, text: "Yes, I play tennis on Saturdays." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn71S1.mp3"),
          options: ["Soccer.", "Basketball.", "Tennis."],
          correctAnswer: "Tennis.",
          hint: "Ouça depois de I play.",
          explanation: "Isso! **Tennis**.",
          correction: "A resposta é **Tennis.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I go swimming every morning.",
          transcript: "I go **swimming** every morning.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn71S2.mp3"),
          options: ["skiing", "swimming", "singing"],
          correctAnswer: "swimming",
          hint: "É um esporte na piscina.",
          explanation: "**Swimming** = natação.",
          correction: "You heard: “I go **swimming** every morning.”",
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
          say: "Wanna play tennis on Sunday?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn71S3.mp3"),
          options: ["Sure! What time?", "I play Sunday.", "It's a tennis."],
          correctAnswer: "Sure! What time?",
          hint: "Ela faz um convite.",
          explanation: "**Sure! What time?** aceita.",
          correction: "The best reply is **“Sure! What time?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to practice more.",
          real: "I gotta practice more.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn71S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn71S4R.mp3"),
          options: [
            "I've got a practice more.",
            "I want to practice more.",
            "I've got to practice more.",
          ],
          correctAnswer: "I've got to practice more.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "Muito bem!",
          correction: "You heard: **“I've got to practice more.”**",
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
          say: "The match was a tie.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn71S5.mp3"),
          options: ["The match was a tide.", "The match was a tie.", "The match was on time."],
          correctAnswer: "The match was a tie.",
          hint: "Tie = empate.",
          explanation: "**A tie** = um empate.",
          correction: "You heard: **“The match was a tie.”**",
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
            { who: "Joe", speaker: 0, text: "Ouch! My knee!" },
            { who: "Trainer", speaker: 1, text: "Stop running. Sit down and rest." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn71S6.mp3"),
          options: ["Joe hurt his knee.", "Joe won the race.", "Joe is resting at home."],
          correctAnswer: "Joe hurt his knee.",
          hint: "Ouch e knee.",
          explanation: "Isso! Ele **machucou o joelho**.",
          correction: "A resposta é **Joe hurt his knee.**",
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

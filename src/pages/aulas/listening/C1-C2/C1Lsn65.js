import createLessonScreen from "../../LessonScreen";

// Feedback & difficult conversations (C1-C2), aula 5 (Review of the set). Set 13 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Theo pede à gerente?",
          lines: [
            { who: "Theo", speaker: 0, text: "Could I get more regular feedback? Not just once a year?" },
            { who: "Manager", speaker: 1, text: "That's a great idea. Monthly one-on-ones?" },
            { who: "Theo", speaker: 0, text: "That would really help." },
            { who: "Manager", speaker: 1, text: "Done." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn65S1.mp3"),
          options: ["A raise.", "A new title.", "Remote work.", "More regular feedback."],
          correctAnswer: "More regular feedback.",
          hint: "Ouça Could I get...",
          explanation: "Isso! **Feedback mais frequente**.",
          correction: "A resposta é **More regular feedback.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's set up monthly one-on-ones.",
          transcript: "Let's set up **monthly** one-on-ones.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn65S2.mp3"),
          options: ["mostly", "monthly", "month"],
          correctAnswer: "monthly",
          hint: "Mensal.",
          explanation: "**One-on-ones** = reuniões individuais.",
          correction: "You heard: “Let's set up **monthly** one-on-ones.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Manager",
          say: "Is there anything I could be doing better as your manager?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn65S3.mp3"),
          options: [
            "You're perfect.",
            "Maybe clearer priorities when deadlines clash.",
            "Better is good.",
            "Nothing, ever.",
          ],
          correctAnswer: "Maybe clearer priorities when deadlines clash.",
          hint: "Ela pede feedback para si.",
          explanation: "Um feedback específico e respeitoso é valioso.",
          correction: "The best reply is **“Maybe clearer priorities when deadlines clash.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I should have said something sooner.",
          real: "I shoulda said somethin' sooner.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn65S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn65S4R.mp3"),
          options: [
            "I should have said something sooner.",
            "I should say something sooner.",
            "I could have said something sooner.",
            "I should have said something later.",
          ],
          correctAnswer: "I should have said something sooner.",
          reductions: [["should have", "shoulda"], ["something", "somethin'"]],
          hint: "Shoulda somethin'.",
          explanation: "Muito bem!",
          correction: "You heard: **“I should have said something sooner.”**",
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
          say: "Let's clear the air.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn65S5.mp3"),
          options: [
            "Let's clear the hair.",
            "Let's clean the air.",
            "Let's clear the air.",
            "Let's clear the area.",
          ],
          correctAnswer: "Let's clear the air.",
          hint: "Clear the air = resolver o mal-estar.",
          explanation: "**Clear the air** = esclarecer as coisas.",
          correction: "You heard: **“Let's clear the air.”**",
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
          question: "Qual é o tom da conversa?",
          lines: [
            { who: "Theo", speaker: 0, text: "Can we talk? About yesterday." },
            { who: "Margot", speaker: 1, text: "Of course. I was hoping you'd ask." },
            { who: "Theo", speaker: 0, text: "I was out of line. I'm sorry." },
            { who: "Margot", speaker: 1, text: "Apology accepted." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn65S6.mp3"),
          options: [
            "Starting a new conflict.",
            "A job interview.",
            "Reconciling after a conflict.",
            "A celebration.",
          ],
          correctAnswer: "Reconciling after a conflict.",
          hint: "Out of line e apology accepted.",
          explanation: "Isso! **Reconciliação**.",
          correction: "A resposta é **Reconciling after a conflict.**",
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

import createLessonScreen from "../../LessonScreen";

// Health & gym (B1-B2), aula 5 (Review of the set). Set 14 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o Kevin quer cancelar a matrícula?",
          lines: [
            { who: "Kevin", speaker: 0, text: "I'd like to cancel my gym membership." },
            { who: "Staff", speaker: 1, text: "May I ask why?" },
            { who: "Kevin", speaker: 0, text: "I'm moving to another city next month." },
            { who: "Staff", speaker: 1, text: "I see. You'll need to give thirty days' notice." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn70S1.mp3"),
          options: [
            "It's too expensive.",
            "He doesn't like the gym.",
            "He's moving to another city.",
          ],
          correctAnswer: "He's moving to another city.",
          hint: "Ouça a resposta dele.",
          explanation: "Isso! Ele **vai se mudar**.",
          correction: "A resposta é **He's moving to another city.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You need to give thirty days' notice.",
          transcript: "You need to give thirty days' **notice**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn70S2.mp3"),
          options: ["nice", "notice", "notes"],
          correctAnswer: "notice",
          hint: "É o aviso prévio.",
          explanation: "**Notice** = aviso prévio.",
          correction: "You heard: “You need to give thirty days' **notice**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Staff",
          say: "Would you like to freeze your membership instead?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn70S3.mp3"),
          options: ["How much does that cost?", "Freeze is cold.", "Yes, I froze."],
          correctAnswer: "How much does that cost?",
          hint: "Ela oferece congelar a matrícula.",
          explanation: "Perguntar o custo é natural.",
          correction: "The best reply is **“How much does that cost?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to stretch more.",
          real: "I gotta stretch more.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn70S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn70S4R.mp3"),
          options: [
            "I've got to sketch more.",
            "I want to stretch more.",
            "I've got to stretch more.",
          ],
          correctAnswer: "I've got to stretch more.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "Muito bem!",
          correction: "You heard: **“I've got to stretch more.”**",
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
          say: "The pool is closed for maintenance.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn70S5.mp3"),
          options: [
            "The pool is closed for the weekend.",
            "The pool is closed for maintenance.",
            "The pool was closed for maintenance.",
          ],
          correctAnswer: "The pool is closed for maintenance.",
          hint: "Ouça o motivo.",
          explanation: "**Maintenance** = manutenção.",
          correction: "You heard: **“The pool is closed for maintenance.”**",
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
            { who: "Kevin", speaker: 0, text: "I did it! I finished the half marathon!" },
            { who: "Trainer", speaker: 1, text: "Two hours and five minutes! Amazing!" },
            { who: "Kevin", speaker: 0, text: "My legs hate me." },
            { who: "Trainer", speaker: 1, text: "Totally worth it." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn70S6.mp3"),
          options: [
            "Kevin finished his race.",
            "Kevin hurt his knee again.",
            "Kevin quit the gym.",
          ],
          correctAnswer: "Kevin finished his race.",
          hint: "I finished!",
          explanation: "Isso! Ele **terminou a meia maratona**.",
          correction: "A resposta é **Kevin finished his race.**",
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

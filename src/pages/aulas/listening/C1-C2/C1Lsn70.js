import createLessonScreen from "../../LessonScreen";

// Tech & startups (C1-C2), aula 5 (Review of the set). Set 14 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a startup vai mudar de rumo?",
          lines: [
            { who: "CEO", speaker: 0, text: "Our users love one feature and ignore the rest." },
            { who: "CTO", speaker: 1, text: "The scheduling tool." },
            { who: "CEO", speaker: 0, text: "Exactly. So we pivot and build everything around it." },
            { who: "CTO", speaker: 1, text: "Risky, but it makes sense." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn70S1.mp3"),
          options: [
            "They ran out of money.",
            "A competitor sued them.",
            "Users only care about one feature.",
            "The CEO is leaving.",
          ],
          correctAnswer: "Users only care about one feature.",
          hint: "Love one feature and ignore the rest.",
          explanation: "Isso! Os usuários **só usam uma função**.",
          correction: "A resposta é **Users only care about one feature.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We're going to pivot.",
          transcript: "We're going to **pivot**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn70S2.mp3"),
          options: ["pilot", "pivot", "picked"],
          correctAnswer: "pivot",
          hint: "Pivot = mudar de rumo.",
          explanation: "**Pivot** = mudar de estratégia.",
          correction: "You heard: “We're going to **pivot**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "CTO",
          say: "Are we sure we're not moving too fast?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn70S3.mp3"),
          options: ["No, but waiting is riskier.", "Fast is quick.", "We're moving.", "Sure."],
          correctAnswer: "No, but waiting is riskier.",
          hint: "Ele expressa dúvida.",
          explanation: "Admitir a incerteza e justificar é maduro.",
          correction: "The best reply is **“No, but waiting is riskier.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We've got to ship it by Friday.",
          real: "We gotta ship it by Friday.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn70S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn70S4R.mp3"),
          options: [
            "We've got to fix it by Friday.",
            "We have to ship it on Friday.",
            "We've got a ship by Friday.",
            "We've got to ship it by Friday.",
          ],
          correctAnswer: "We've got to ship it by Friday.",
          reductions: [["we've got to", "we gotta"]],
          hint: "Gotta.",
          explanation: "**Ship it** = lançar.",
          correction: "You heard: **“We've got to ship it by Friday.”**",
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
          say: "That's a feature, not a bug.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn70S5.mp3"),
          options: [
            "That's a future, not a bug.",
            "That's a feature, not a bug.",
            "That's a feature, not a bag.",
            "That was a feature, not a bug.",
          ],
          correctAnswer: "That's a feature, not a bug.",
          hint: "Piada clássica de tecnologia.",
          explanation: "**Feature, not a bug** = é proposital.",
          correction: "You heard: **“That's a feature, not a bug.”**",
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
            { who: "CEO", speaker: 0, text: "We just got acquired." },
            { who: "CTO", speaker: 1, text: "Wait, what? By who?" },
            { who: "CEO", speaker: 0, text: "The company we pitched last spring." },
            { who: "CTO", speaker: 1, text: "No way!" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn70S6.mp3"),
          options: [
            "They went bankrupt.",
            "Their startup was acquired.",
            "They lost a client.",
            "They're starting a company.",
          ],
          correctAnswer: "Their startup was acquired.",
          hint: "We just got acquired.",
          explanation: "Isso! A startup **foi comprada**.",
          correction: "A resposta é **Their startup was acquired.**",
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

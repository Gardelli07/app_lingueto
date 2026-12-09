import createLessonScreen from "../../LessonScreen";

// Team meeting (B1-B2), aula 1 (Monday meeting). Set 8 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o principal objetivo da semana?",
          lines: [
            { who: "Manager", speaker: 0, text: "OK team, our main goal this week is to finish the client report." },
            { who: "Raj", speaker: 1, text: "Is the deadline still Friday?" },
            { who: "Manager", speaker: 0, text: "Thursday, actually. They moved it up." },
            { who: "Raj", speaker: 1, text: "Oh, that's tight." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn36S1.mp3"),
          options: ["Finish the client report.", "Hire a new person.", "Plan a party."],
          correctAnswer: "Finish the client report.",
          hint: "Ouça main goal.",
          explanation: "Isso! **Finish the client report**.",
          correction: "A resposta é **Finish the client report.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "They moved the deadline up.",
          transcript: "They moved the deadline **up**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn36S2.mp3"),
          options: ["off", "out", "up"],
          correctAnswer: "up",
          hint: "Move up = antecipar.",
          explanation: "**Moved it up** = anteciparam.",
          correction: "You heard: “They moved the deadline **up**.”",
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
          say: "Can anyone help Raj with the slides?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn36S3.mp3"),
          options: ["Slides are fun.", "I can. I'm free this afternoon.", "Raj is helping."],
          correctAnswer: "I can. I'm free this afternoon.",
          hint: "Ela pede um voluntário.",
          explanation: "Oferecer ajuda com horário é ótimo.",
          correction: "The best reply is **“I can. I'm free this afternoon.”**",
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
          question: "Onde eles estão?",
          lines: [
            { who: "Manager", speaker: 0, text: "Let's go around the table. Raj, any updates?" },
            { who: "Raj", speaker: 1, text: "The design is ninety percent done." },
            { who: "Manager", speaker: 0, text: "Great. And the client feedback?" },
            { who: "Raj", speaker: 1, text: "Still waiting on legal." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn36S4.mp3"),
          options: ["In a team meeting.", "At a job interview.", "In a classroom."],
          correctAnswer: "In a team meeting.",
          hint: "Updates e go around the table.",
          explanation: "Exato! Numa **reunião de equipe**.",
          correction: "A resposta é **In a team meeting.**",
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
          say: "Let's touch base on Wednesday.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn36S5.mp3"),
          options: [
            "Let's touch base on Tuesday.",
            "Let's talk based on Wednesday.",
            "Let's touch base on Wednesday.",
          ],
          correctAnswer: "Let's touch base on Wednesday.",
          hint: "Touch base = conversar rapidamente.",
          explanation: "**Touch base** = alinhar rapidamente.",
          correction: "You heard: **“Let's touch base on Wednesday.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to have to work late.",
          real: "We're gonna hafta work late.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn36S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn36S6R.mp3"),
          options: [
            "We're going to work late.",
            "We're going to have to work late.",
            "We have to work a lot.",
          ],
          correctAnswer: "We're going to have to work late.",
          reductions: [["going to", "gonna"], ["have to", "hafta"]],
          hint: "Gonna hafta = going to have to.",
          explanation: "Muito bem!",
          correction: "You heard: **“We're going to have to work late.”**",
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

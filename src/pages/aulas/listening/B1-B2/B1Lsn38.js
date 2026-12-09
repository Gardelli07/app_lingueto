import createLessonScreen from "../../LessonScreen";

// Team meeting (B1-B2), aula 3 (Deadlines and percentages). Set 8 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Sales went up fifteen percent.",
          transcript: "Sales went up **fifteen** percent.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn38S1.mp3"),
          options: ["fifty", "fifteen", "sixteen"],
          correctAnswer: "fifteen",
          hint: "Teen no final.",
          explanation: "**Fifteen percent** = 15%.",
          correction: "You heard: “Sales went up **fifteen** percent.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We're at about seventy percent.",
          transcript: "We're at about **seventy** percent.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn38S2.mp3"),
          options: ["seventy", "seventeen", "seven"],
          correctAnswer: "seventy",
          hint: "Ty no final.",
          explanation: "**Seventy percent** = 70%.",
          correction: "You heard: “We're at about **seventy** percent.”",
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
          say: "The deadline is the thirtieth.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn38S3.mp3"),
          options: [
            "The deadline is the thirteenth.",
            "The deadline was the thirtieth.",
            "The deadline is the thirtieth.",
          ],
          correctAnswer: "The deadline is the thirtieth.",
          hint: "Ouça o número e o tempo verbal.",
          explanation: "**The thirtieth** = dia 30.",
          correction: "You heard: **“The deadline is the thirtieth.”**",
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
          say: "We need it by end of day Tuesday.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn38S4.mp3"),
          options: [
            "We need it by end of day Thursday.",
            "We need it by end of day Tuesday.",
            "We need it by the end of Tuesday's meeting.",
          ],
          correctAnswer: "We need it by end of day Tuesday.",
          hint: "EOD = fim do dia.",
          explanation: "**End of day Tuesday** = até o fim de terça.",
          correction: "You heard: **“We need it by end of day Tuesday.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto as vendas caíram?",
          lines: [
            { who: "Raj", speaker: 0, text: "How did we do last quarter?" },
            { who: "Manager", speaker: 1, text: "Sales dropped by twelve percent." },
            { who: "Raj", speaker: 0, text: "That's worse than expected." },
            { who: "Manager", speaker: 1, text: "Yes, but we have a plan." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn38S5.mp3"),
          options: ["Twelve percent.", "Twenty percent.", "Two percent."],
          correctAnswer: "Twelve percent.",
          hint: "Ouça o número depois de dropped by.",
          explanation: "Isso! **Twelve percent**.",
          correction: "A resposta é **Twelve percent.**",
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
          say: "Can you get it done by three?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn38S6.mp3"),
          options: ["Three is a number.", "I got it by three.", "Three is tight, but I'll try."],
          correctAnswer: "Three is tight, but I'll try.",
          hint: "Ela pede um prazo.",
          explanation: "Ser honesto sobre o prazo é profissional.",
          correction: "The best reply is **“Three is tight, but I'll try.”**",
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

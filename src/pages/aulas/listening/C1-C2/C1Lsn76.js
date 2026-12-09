import createLessonScreen from "../../LessonScreen";

// Final review (C1-C2), aula 1 (Work and business (sets 1–4, 8, 14)). Set 16 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Rachel consegue na negociação?",
          lines: [
            { who: "Rachel", speaker: 0, text: "So we're agreed on the remote days?" },
            { who: "Director", speaker: 1, text: "Two a week, as long as client meetings stay in person." },
            { who: "Rachel", speaker: 0, text: "That works." },
            { who: "Director", speaker: 1, text: "Great, I'll update the contract." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn76S1.mp3"),
          options: [
            "Full remote.",
            "No remote days.",
            "A pay cut.",
            "Two remote days with a condition.",
          ],
          correctAnswer: "Two remote days with a condition.",
          hint: "As long as...",
          explanation: "Isso! **Dois dias remotos com condição**.",
          correction: "A resposta é **Two remote days with a condition.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's circle back next quarter.",
          transcript: "Let's circle back next **quarter**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn76S2.mp3"),
          options: ["quieter", "quarter", "water"],
          correctAnswer: "quarter",
          hint: "Quarter = trimestre.",
          explanation: "**Next quarter** = próximo trimestre.",
          correction: "You heard: “Let's circle back next **quarter**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Investor",
          say: "Why should I believe these projections?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn76S3.mp3"),
          options: [
            "Believe me.",
            "Projections are numbers.",
            "Because they're based on signed contracts, not hopes.",
            "You shouldn't.",
          ],
          correctAnswer: "Because they're based on signed contracts, not hopes.",
          hint: "Ele desafia seus números.",
          explanation: "Responder com fatos concretos convence.",
          correction: "The best reply is **“Because they're based on signed contracts, not hopes.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to need to circle back.",
          real: "We're gonna needa circle back.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn76S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn76S4R.mp3"),
          options: [
            "We're going to need to cycle back.",
            "We're going to need to circle back.",
            "We need to circle back.",
            "We're going to need a circle back.",
          ],
          correctAnswer: "We're going to need to circle back.",
          reductions: [["going to", "gonna"], ["need to", "needa"]],
          hint: "Gonna needa.",
          explanation: "Muito bem!",
          correction: "You heard: **“We're going to need to circle back.”**",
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
          say: "The deal fell through.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn76S5.mp3"),
          options: [
            "The deal fell through.",
            "The deal fell true.",
            "The deal went through.",
            "The deal fell through again.",
          ],
          correctAnswer: "The deal fell through.",
          hint: "Fall through = não se concretizar.",
          explanation: "**Fell through** = não deu certo.",
          correction: "You heard: **“The deal fell through.”**",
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
          question: "Qual é o clima da reunião?",
          lines: [
            { who: "CEO", speaker: 0, text: "We missed the target. Again." },
            { who: "CFO", speaker: 1, text: "But the trend is improving." },
            { who: "CEO", speaker: 0, text: "Fine. Show me the plan." },
            { who: "CFO", speaker: 1, text: "Pulling it up now." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn76S6.mp3"),
          options: [
            "Celebratory.",
            "Hostile and hopeless.",
            "Relaxed.",
            "Tense but solution-oriented.",
          ],
          correctAnswer: "Tense but solution-oriented.",
          hint: "Frustration, mas show me the plan.",
          explanation: "Isso! **Tenso, mas focado em solução**.",
          correction: "A resposta é **Tense but solution-oriented.**",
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

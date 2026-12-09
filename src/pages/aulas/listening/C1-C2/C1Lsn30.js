import createLessonScreen from "../../LessonScreen";

// Sarcasm & humor (C1-C2), aula 5 (Review of the set). Set 6 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Ava insinua?",
          lines: [
            { who: "Callum", speaker: 0, text: "I'll be ready in five minutes." },
            { who: "Ava", speaker: 1, text: "Your five minutes or normal people's five minutes?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn30S1.mp3"),
          options: [
            "Callum is always late.",
            "Callum is very punctual.",
            "She has a watch.",
            "Five minutes is too long.",
          ],
          correctAnswer: "Callum is always late.",
          hint: "Your five minutes com ironia.",
          explanation: "Isso! O Callum **sempre se atrasa**.",
          correction: "A resposta é **Callum is always late.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Don't take it personally.",
          transcript: "Don't **take** it personally.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn30S2.mp3"),
          options: ["make", "tape", "take"],
          correctAnswer: "take",
          hint: "Take it personally = levar para o lado pessoal.",
          explanation: "**Don't take it personally** = não leve para o lado pessoal.",
          correction: "You heard: “Don't **take** it personally.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Ava",
          say: "Wow, you cleaned the kitchen. Should I call the news?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn30S3.mp3"),
          options: [
            "Very funny. I clean sometimes!",
            "Yes, call them.",
            "The news is on.",
            "Kitchens are clean.",
          ],
          correctAnswer: "Very funny. I clean sometimes!",
          hint: "Ela está provocando.",
          explanation: "Responder com humor defensivo é natural.",
          correction: "The best reply is **“Very funny. I clean sometimes!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm just messing with you.",
          real: "I'm just messin' with ya.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn30S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn30S4R.mp3"),
          options: [
            "I'm just messing with them.",
            "I'm just mixing with you.",
            "I was just messing with you.",
            "I'm just messing with you.",
          ],
          correctAnswer: "I'm just messing with you.",
          reductions: [["messing", "messin'"], ["you", "ya"]],
          hint: "Messin' with ya.",
          explanation: "**Messing with you** = zoando você.",
          correction: "You heard: **“I'm just messing with you.”**",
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
          say: "You crack me up.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn30S5.mp3"),
          options: [
            "You crack me open.",
            "You track me up.",
            "You crack me up.",
            "You cracked me up.",
          ],
          correctAnswer: "You crack me up.",
          hint: "Crack up = fazer rir muito.",
          explanation: "**You crack me up** = você me mata de rir.",
          correction: "You heard: **“You crack me up.”**",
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
          question: "Qual é o tom desta conversa?",
          lines: [
            { who: "Callum", speaker: 0, text: "Did you eat the last cookie?" },
            { who: "Ava", speaker: 1, text: "What cookie? I see no cookie." },
            { who: "Callum", speaker: 0, text: "There are crumbs on your shirt." },
            { who: "Ava", speaker: 1, text: "Planted evidence." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn30S6.mp3"),
          options: ["Serious and angry.", "Playful and joking.", "Sad.", "Formal."],
          correctAnswer: "Playful and joking.",
          hint: "Ela brinca com planted evidence.",
          explanation: "Isso! **Brincalhão**.",
          correction: "A resposta é **Playful and joking.**",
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

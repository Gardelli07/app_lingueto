import createLessonScreen from "../../LessonScreen";

// Debates & opinions (C1-C2), aula 1 (The dinner-table debate). Set 5 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a posição do Dan sobre carros elétricos?",
          lines: [
            { who: "Elena", speaker: 0, text: "Electric cars are the only way forward." },
            { who: "Dan", speaker: 1, text: "I'm not against them, but until the grid runs on clean energy, we're just moving the pollution somewhere else." },
            { who: "Elena", speaker: 0, text: "That's a bit of a stretch." },
            { who: "Dan", speaker: 1, text: "Is it, though?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn21S1.mp3"),
          options: [
            "He hates electric cars.",
            "He has reservations about their real impact.",
            "He fully agrees with Elena.",
            "He wants to buy one tomorrow.",
          ],
          correctAnswer: "He has reservations about their real impact.",
          hint: "I'm not against them, but...",
          explanation: "Isso! Ele tem **ressalvas** sobre o impacto real.",
          correction: "A resposta é **He has reservations about their real impact.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That's a bit of a stretch.",
          transcript: "That's a bit of a **stretch**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn21S2.mp3"),
          options: ["stress", "sketch", "stretch"],
          correctAnswer: "stretch",
          hint: "Stretch aqui = exagero.",
          explanation: "**A bit of a stretch** = um certo exagero.",
          correction: "You heard: “That's a bit of a **stretch**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Dan",
          say: "Come on, you can't seriously believe that.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn21S3.mp3"),
          options: [
            "Come on is a phrase.",
            "I can't believe.",
            "I do, and here's why.",
            "Seriously?",
          ],
          correctAnswer: "I do, and here's why.",
          hint: "Ele desafia você. Sustente sua posição.",
          explanation: "Manter a posição e argumentar é firme e educado.",
          correction: "The best reply is **“I do, and here's why.”**",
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
          question: "Qual é o clima da conversa agora?",
          lines: [
            { who: "Elena", speaker: 0, text: "OK, maybe we're both partly right." },
            { who: "Dan", speaker: 1, text: "I'll drink to that." },
            { who: "Elena", speaker: 0, text: "More wine?" },
            { who: "Dan", speaker: 1, text: "Please." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn21S4.mp3"),
          options: [
            "They've found common ground.",
            "They're still fighting.",
            "Dan is leaving.",
            "Elena is offended.",
          ],
          correctAnswer: "They've found common ground.",
          hint: "Both partly right e I'll drink to that.",
          explanation: "Isso! Eles **chegaram a um meio-termo**.",
          correction: "A resposta é **They've found common ground.**",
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
          say: "You're missing the bigger picture.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn21S5.mp3"),
          options: [
            "You're missing the bigger pitcher.",
            "You're kissing the bigger picture.",
            "You're missing a bigger picture.",
            "You're missing the bigger picture.",
          ],
          correctAnswer: "You're missing the bigger picture.",
          hint: "Bigger picture = visão geral.",
          explanation: "**The bigger picture** = o quadro geral.",
          correction: "You heard: **“You're missing the bigger picture.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm not going to change your mind, am I?",
          real: "I'm not gonna change your mind, am I?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn21S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn21S6R.mp3"),
          options: [
            "I'm not going to change my mind, am I?",
            "I won't change your mind, will I?",
            "I'm not going to change your mind, am I?",
            "I'm not going to change your mind, are you?",
          ],
          correctAnswer: "I'm not going to change your mind, am I?",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "**Change your mind** = fazer você mudar de ideia.",
          correction: "You heard: **“I'm not going to change your mind, am I?”**",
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

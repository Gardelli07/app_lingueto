import createLessonScreen from "../../LessonScreen";

// Debates & opinions (C1-C2), aula 3 (Two sides of an argument). Set 5 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que é o debate?",
          lines: [
            { who: "Moderator", speaker: 0, text: "Should social media be banned for under-sixteens?" },
            { who: "Speaker A", speaker: 1, text: "Yes. The mental health data is alarming." },
            { who: "Moderator", speaker: 0, text: "And the other side?" },
            { who: "Speaker A", speaker: 1, text: "Some say bans don't work and kids will just lie about their age." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn23S1.mp3"),
          options: [
            "Raising the driving age.",
            "Banning social media for teenagers.",
            "School uniforms.",
            "Phone prices.",
          ],
          correctAnswer: "Banning social media for teenagers.",
          hint: "Ouça a pergunta do moderador.",
          explanation: "Isso! **Proibir redes sociais para menores de 16**.",
          correction: "A resposta é **Banning social media for teenagers.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o argumento a favor?",
          lines: [
            { who: "Moderator", speaker: 0, text: "Should social media be banned for under-sixteens?" },
            { who: "Speaker A", speaker: 1, text: "Yes. The mental health data is alarming." },
            { who: "Moderator", speaker: 0, text: "And the other side?" },
            { who: "Speaker A", speaker: 1, text: "Some say bans don't work and kids will just lie about their age." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn23S2.mp3"),
          options: ["Mental health data.", "Cost of phones.", "Better grades.", "Privacy laws."],
          correctAnswer: "Mental health data.",
          hint: "Ouça o Yes.",
          explanation: "Isso! **Os dados de saúde mental**.",
          correction: "A resposta é **Mental health data.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o argumento contra?",
          lines: [
            { who: "Moderator", speaker: 0, text: "Should social media be banned for under-sixteens?" },
            { who: "Speaker A", speaker: 1, text: "Yes. The mental health data is alarming." },
            { who: "Moderator", speaker: 0, text: "And the other side?" },
            { who: "Speaker A", speaker: 1, text: "Some say bans don't work and kids will just lie about their age." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn23S3.mp3"),
          options: [
            "It's too expensive.",
            "Parents will complain.",
            "Schools need it.",
            "Kids will lie about their age.",
          ],
          correctAnswer: "Kids will lie about their age.",
          hint: "Ouça Some say.",
          explanation: "Isso! **Crianças vão mentir a idade**.",
          correction: "A resposta é **Kids will lie about their age.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Moderator",
          say: "Where do you personally stand?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn23S4.mp3"),
          options: [
            "I'm standing here.",
            "Personally is a word.",
            "Somewhere in the middle, honestly.",
            "I stand up.",
          ],
          correctAnswer: "Somewhere in the middle, honestly.",
          hint: "Ele pede sua opinião.",
          explanation: "Uma posição matizada é legítima.",
          correction: "The best reply is **“Somewhere in the middle, honestly.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The data is alarming.",
          transcript: "The data is **alarming**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn23S5.mp3"),
          options: ["alarming", "charming", "alarm"],
          correctAnswer: "alarming",
          hint: "Quer dizer preocupante.",
          explanation: "**Alarming** = alarmante.",
          correction: "You heard: “The data is **alarming**.”",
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
          say: "Both sides make valid points.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn23S6.mp3"),
          options: [
            "Both sides make valid points.",
            "Both sides make solid points.",
            "Both sides made valid points.",
            "Both sides make valid joints.",
          ],
          correctAnswer: "Both sides make valid points.",
          hint: "Ouça o adjetivo e o tempo verbal.",
          explanation: "**Valid points** = argumentos válidos.",
          correction: "You heard: **“Both sides make valid points.”**",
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

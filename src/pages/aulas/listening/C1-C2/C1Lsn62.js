import createLessonScreen from "../../LessonScreen";

// Feedback & difficult conversations (C1-C2), aula 2 (Criticism wrapped in praise). Set 13 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a gerente realmente quer dizer?",
          lines: [
            { who: "Manager", speaker: 0, text: "Your report was really thorough. Maybe next time it could be, say, a third of the length?" },
            { who: "Theo", speaker: 1, text: "Oh. Right. I'll cut it down." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn62S1.mp3"),
          options: [
            "The report was perfect.",
            "The report was too short.",
            "She didn't read it.",
            "The report was far too long.",
          ],
          correctAnswer: "The report was far too long.",
          hint: "Maybe next time... a third of the length.",
          explanation: "Isso! O relatório estava **longo demais**.",
          correction: "A resposta é **The report was far too long.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Theo recebe a crítica?",
          lines: [
            { who: "Manager", speaker: 0, text: "Your presentation had great energy, but the data needs work." },
            { who: "Theo", speaker: 1, text: "Understood. Could you point me to the weakest sections?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn62S2.mp3"),
          options: ["Defensively.", "Constructively.", "Angrily.", "Sarcastically."],
          correctAnswer: "Constructively.",
          hint: "Ele pede detalhes para melhorar.",
          explanation: "Isso! **Construtivamente**.",
          correction: "A resposta é **Constructively.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o colega quer dizer?",
          lines: [
            { who: "Theo", speaker: 0, text: "What did you think of my design?" },
            { who: "Colleague", speaker: 1, text: "It's... bold. Very bold. Definitely a choice." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn62S3.mp3"),
          options: [
            "He doesn't really like it.",
            "He loves it.",
            "He thinks it's too simple.",
            "He wants a copy.",
          ],
          correctAnswer: "He doesn't really like it.",
          hint: "Definitely a choice.",
          explanation: "Isso! Ele **não gostou muito**.",
          correction: "A resposta é **He doesn't really like it.**",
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
          say: "I wonder if the tone might come across a bit strong.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn62S4.mp3"),
          options: [
            "Tone is strong.",
            "I wonder too.",
            "No, it's fine.",
            "Good point. I'll soften it before sending.",
          ],
          correctAnswer: "Good point. I'll soften it before sending.",
          hint: "É uma crítica indireta.",
          explanation: "Aceitar e ajustar é profissional.",
          correction: "The best reply is **“Good point. I'll soften it before sending.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Theo",
          say: "I don't think that's fair.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn62S5.mp3"),
          options: [
            "It is fair.",
            "Fair is fine.",
            "I hear you. Can you tell me which part feels unfair?",
            "OK, never mind.",
          ],
          correctAnswer: "I hear you. Can you tell me which part feels unfair?",
          hint: "Você é o gestor. Ele está na defensiva.",
          explanation: "Abrir espaço para ele explicar desarma a tensão.",
          correction: "The best reply is **“I hear you. Can you tell me which part feels unfair?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It needs a bit more polish.",
          transcript: "It needs a bit more **polish**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn62S6.mp3"),
          options: ["polish", "polished", "police"],
          correctAnswer: "polish",
          hint: "Polish = acabamento.",
          explanation: "**Polish** = refinamento.",
          correction: "You heard: “It needs a bit more **polish**.”",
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

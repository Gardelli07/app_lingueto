import createLessonScreen from "../../LessonScreen";

// Business meetings (C1-C2), aula 4 (Diplomatic disagreement). Set 2 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Sam realmente pensa da proposta?",
          lines: [
            { who: "Manager", speaker: 0, text: "I think we should launch in two weeks." },
            { who: "Sam", speaker: 1, text: "I see the appeal. I just wonder whether we're being a bit optimistic about QA." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn09S1.mp3"),
          options: [
            "He fully agrees.",
            "He wants to launch tomorrow.",
            "He thinks it's too soon.",
            "He doesn't care.",
          ],
          correctAnswer: "He thinks it's too soon.",
          hint: "I just wonder whether... optimistic.",
          explanation: "Isso! Ele acha **cedo demais**, mas fala com diplomacia.",
          correction: "A resposta é **He thinks it's too soon.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Priya discorda?",
          lines: [
            { who: "Manager", speaker: 0, text: "Let's cut the training budget." },
            { who: "Priya", speaker: 1, text: "With respect, I'd push back on that. Training is what keeps our turnover low." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn09S2.mp3"),
          options: [
            "Rudely.",
            "Sarcastically.",
            "Firmly but respectfully.",
            "She doesn't disagree.",
          ],
          correctAnswer: "Firmly but respectfully.",
          hint: "With respect, I'd push back.",
          explanation: "Isso! **Firme, mas respeitosa**.",
          correction: "A resposta é **Firmly but respectfully.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o comentário do Sam sugere?",
          lines: [
            { who: "Manager", speaker: 0, text: "The client loved the first draft." },
            { who: "Sam", speaker: 1, text: "Is that why they sent forty pages of changes?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn09S3.mp3"),
          options: [
            "The client loved it.",
            "The client didn't really love it.",
            "Forty pages is normal.",
            "Sam wrote the changes.",
          ],
          correctAnswer: "The client didn't really love it.",
          hint: "Forty pages of changes com ironia.",
          explanation: "Isso! O cliente **não amou** tanto assim.",
          correction: "A resposta é **The client didn't really love it.**",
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
          say: "I've made my decision.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn09S4.mp3"),
          options: [
            "Understood. I'll make it work.",
            "No, you haven't.",
            "Decisions are made.",
            "I decide.",
          ],
          correctAnswer: "Understood. I'll make it work.",
          hint: "A decisão foi tomada.",
          explanation: "Aceitar com profissionalismo é o certo.",
          correction: "The best reply is **“Understood. I'll make it work.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Priya",
          say: "Could I offer a slightly different perspective?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn09S5.mp3"),
          options: [
            "Perspectives are different.",
            "No, I'm offering.",
            "Slightly is a word.",
            "Of course, go ahead.",
          ],
          correctAnswer: "Of course, go ahead.",
          hint: "Ela pede para discordar.",
          explanation: "Dar espaço é o comportamento de bom líder.",
          correction: "The best reply is **“Of course, go ahead.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'd push back on that.",
          transcript: "I'd **push** back on that.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn09S6.mp3"),
          options: ["pull", "push", "posh"],
          correctAnswer: "push",
          hint: "Push back = discordar, resistir.",
          explanation: "**Push back** = contestar.",
          correction: "You heard: “I'd **push** back on that.”",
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

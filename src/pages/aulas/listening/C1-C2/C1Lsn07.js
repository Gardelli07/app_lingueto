import createLessonScreen from "../../LessonScreen";

// Business meetings (C1-C2), aula 2 (The action items). Set 2 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "O que eles estão decidindo?",
          lines: [
            { who: "Manager", speaker: 0, text: "OK, so Priya owns the client deck, due Thursday." },
            { who: "Sam", speaker: 1, text: "I'll handle the budget review, but I'll need input from finance." },
            { who: "Manager", speaker: 0, text: "Fine. And the vendor call?" },
            { who: "Sam", speaker: 1, text: "Priya, can you take that? I'm swamped." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn07S1.mp3"),
          options: [
            "Where to have lunch.",
            "Whether to cancel the project.",
            "Who will be promoted.",
            "Who is responsible for each task.",
          ],
          correctAnswer: "Who is responsible for each task.",
          hint: "Owns, handle, take that.",
          explanation: "Isso! **Quem faz cada tarefa**.",
          correction: "A resposta é **Who is responsible for each task.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o Sam passa a ligação com o fornecedor para a Priya?",
          lines: [
            { who: "Manager", speaker: 0, text: "OK, so Priya owns the client deck, due Thursday." },
            { who: "Sam", speaker: 1, text: "I'll handle the budget review, but I'll need input from finance." },
            { who: "Manager", speaker: 0, text: "Fine. And the vendor call?" },
            { who: "Sam", speaker: 1, text: "Priya, can you take that? I'm swamped." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn07S2.mp3"),
          options: [
            "He's too busy.",
            "He doesn't like the vendor.",
            "Priya asked for it.",
            "He's going on vacation.",
          ],
          correctAnswer: "He's too busy.",
          hint: "Swamped = sobrecarregado.",
          explanation: "Isso! Ele está **sobrecarregado**.",
          correction: "A resposta é **He's too busy.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando a apresentação para o cliente deve ficar pronta?",
          lines: [
            { who: "Manager", speaker: 0, text: "OK, so Priya owns the client deck, due Thursday." },
            { who: "Sam", speaker: 1, text: "I'll handle the budget review, but I'll need input from finance." },
            { who: "Manager", speaker: 0, text: "Fine. And the vendor call?" },
            { who: "Sam", speaker: 1, text: "Priya, can you take that? I'm swamped." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn07S3.mp3"),
          options: ["Tuesday.", "End of month.", "Today.", "Thursday."],
          correctAnswer: "Thursday.",
          hint: "Ouça due.",
          explanation: "Isso! **Thursday**.",
          correction: "A resposta é **Thursday.**",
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
          say: "Can you take the vendor call? I'm swamped.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn07S4.mp3"),
          options: [
            "Swamped is wet.",
            "The vendor is calling.",
            "I can, if you cover my one o'clock.",
            "I take calls.",
          ],
          correctAnswer: "I can, if you cover my one o'clock.",
          hint: "Ela pede um favor.",
          explanation: "Aceitar com uma troca é comum no trabalho.",
          correction: "The best reply is **“I can, if you cover my one o'clock.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm completely swamped this week.",
          transcript: "I'm completely **swamped** this week.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn07S5.mp3"),
          options: ["swapped", "swamped", "stamped"],
          correctAnswer: "swamped",
          hint: "Quer dizer sobrecarregado.",
          explanation: "**Swamped** = atolado de trabalho.",
          correction: "You heard: “I'm completely **swamped** this week.”",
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
          say: "Who's the point person on this?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn07S6.mp3"),
          options: [
            "Who's the point person on this?",
            "Who's the point of this?",
            "Who's the pointed person on this?",
            "Who's the point person on these?",
          ],
          correctAnswer: "Who's the point person on this?",
          hint: "Point person = responsável.",
          explanation: "**Point person** = pessoa de referência.",
          correction: "You heard: **“Who's the point person on this?”**",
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

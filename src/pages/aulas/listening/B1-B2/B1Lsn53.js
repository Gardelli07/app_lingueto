import createLessonScreen from "../../LessonScreen";

// Courses & school (B1-B2), aula 3 (The teacher's instructions). Set 11 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que a professora está falando?",
          lines: [
            { who: "Teacher", speaker: 0, text: "For homework, take ten photos of shadows and pick your best three." },
            { who: "Victor", speaker: 1, text: "Can we use our phones?" },
            { who: "Teacher", speaker: 0, text: "Yes, but no filters." },
            { who: "Victor", speaker: 1, text: "OK." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn53S1.mp3"),
          options: ["A school trip.", "A homework assignment.", "The final exam."],
          correctAnswer: "A homework assignment.",
          hint: "For homework...",
          explanation: "Isso! Uma **tarefa de casa**.",
          correction: "A resposta é **A homework assignment.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantas fotos eles devem entregar?",
          lines: [
            { who: "Teacher", speaker: 0, text: "For homework, take ten photos of shadows and pick your best three." },
            { who: "Victor", speaker: 1, text: "Can we use our phones?" },
            { who: "Teacher", speaker: 0, text: "Yes, but no filters." },
            { who: "Victor", speaker: 1, text: "OK." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn53S2.mp3"),
          options: ["Three.", "Ten.", "Thirteen."],
          correctAnswer: "Three.",
          hint: "Ouça pick your best.",
          explanation: "Isso! Tiram 10 e entregam **3**.",
          correction: "A resposta é **Three.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que não é permitido?",
          lines: [
            { who: "Teacher", speaker: 0, text: "For homework, take ten photos of shadows and pick your best three." },
            { who: "Victor", speaker: 1, text: "Can we use our phones?" },
            { who: "Teacher", speaker: 0, text: "Yes, but no filters." },
            { who: "Victor", speaker: 1, text: "OK." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn53S3.mp3"),
          options: ["Phones.", "Shadows.", "Filters."],
          correctAnswer: "Filters.",
          hint: "Ouça yes, but no...",
          explanation: "Isso! **No filters**.",
          correction: "A resposta é **Filters.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Teacher",
          say: "Any questions?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn53S4.mp3"),
          options: ["Questions are due.", "When is it due?", "Yes, any."],
          correctAnswer: "When is it due?",
          hint: "Ela abre para dúvidas.",
          explanation: "Perguntar o prazo é a dúvida mais útil.",
          correction: "The best reply is **“When is it due?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Pick your best three.",
          transcript: "**Pick** your best three.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn53S5.mp3"),
          options: ["Pick", "Peek", "Pig"],
          correctAnswer: "Pick",
          hint: "Quer dizer escolher.",
          explanation: "**Pick** = escolher.",
          correction: "You heard: “**Pick** your best three.”",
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
          say: "Hand it in by Monday.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn53S6.mp3"),
          options: ["Hand it in on Monday.", "Hand it out by Monday.", "Hand it in by Monday."],
          correctAnswer: "Hand it in by Monday.",
          hint: "Hand in = entregar.",
          explanation: "**Hand in** = entregar.",
          correction: "You heard: **“Hand it in by Monday.”**",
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

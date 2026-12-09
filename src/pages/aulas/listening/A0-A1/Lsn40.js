import createLessonScreen from "../../LessonScreen";

// At work (A0-A1), aula 4 (Pleased boss vs annoyed boss). Set 8 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a chefe está?",
          lines: [
            { who: "Ms. Park", speaker: 0, text: "Great job on the presentation, Tom!" },
            { who: "Tom", speaker: 1, text: "Thank you so much!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn40S1.mp3"),
          options: ["Pleased.", "Annoyed.", "Worried."],
          correctAnswer: "Pleased.",
          hint: "Ouça o tom e o elogio.",
          explanation: "Isso! Ela está **satisfeita**.",
          correction: "A resposta é **Pleased.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o chefe está?",
          lines: [
            { who: "Mr. Lee", speaker: 0, text: "You're late again, Tom." },
            { who: "Tom", speaker: 1, text: "Sorry, the bus was late." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn40S2.mp3"),
          options: ["Pleased.", "Excited.", "Annoyed."],
          correctAnswer: "Annoyed.",
          hint: "Again mostra que não é a primeira vez.",
          explanation: "Isso! Ele está **irritado**: late again.",
          correction: "A resposta é **Annoyed.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o chefe quer dizer?",
          lines: [
            { who: "Tom", speaker: 0, text: "I finished the report at midnight." },
            { who: "Mr. Lee", speaker: 1, text: "Wow, right on time." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn40S3.mp3"),
          options: ["The report was early.", "The report was late.", "The report was perfect."],
          correctAnswer: "The report was late.",
          hint: "Right on time com ironia quer dizer o contrário.",
          explanation: "Isso! Foi irônico: o relatório **atrasou**.",
          correction: "A resposta é **The report was late.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Ms. Park",
          say: "Thanks for your help today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn40S4.mp3"),
          options: ["You're welcome! Anytime.", "I'm sorry.", "It's today."],
          correctAnswer: "You're welcome! Anytime.",
          hint: "Ela agradece.",
          explanation: "**You're welcome! Anytime** = De nada! Quando precisar.",
          correction: "The best reply is **“You're welcome! Anytime.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mr. Lee",
          say: "The printer isn't working again!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn40S5.mp3"),
          options: ["Great news!", "It's black and white.", "I can call IT for you."],
          correctAnswer: "I can call IT for you.",
          hint: "Ele tem um problema.",
          explanation: "Oferecer ajuda é a melhor resposta.",
          correction: "The best reply is **“I can call IT for you.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You did a great job.",
          transcript: "You did a great **job**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn40S6.mp3"),
          options: ["jog", "job", "joke"],
          correctAnswer: "job",
          hint: "Great job = bom trabalho.",
          explanation: "**Great job** = bom trabalho.",
          correction: "You heard: “You did a great **job**.”",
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

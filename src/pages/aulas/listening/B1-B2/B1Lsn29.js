import createLessonScreen from "../../LessonScreen";

// Cars & repairs (B1-B2), aula 4 (The suspicious customer). Set 6 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Greg se sente sobre o preço?",
          lines: [
            { who: "Mechanic", speaker: 0, text: "You also need new filters, belts and a full service." },
            { who: "Greg", speaker: 1, text: "All of that? The car was fine last week." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn29S1.mp3"),
          options: ["Grateful.", "Suspicious.", "Excited."],
          correctAnswer: "Suspicious.",
          hint: "Ouça o tom e a pergunta dele.",
          explanation: "Isso! Ele está **desconfiado**.",
          correction: "A resposta é **Suspicious.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Greg quer dizer?",
          lines: [
            { who: "Mechanic", speaker: 0, text: "It's a really good deal." },
            { who: "Greg", speaker: 1, text: "Oh, I'm sure it is." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn29S2.mp3"),
          options: [
            "He doesn't believe it's a good deal.",
            "He agrees completely.",
            "He wants to pay more.",
          ],
          correctAnswer: "He doesn't believe it's a good deal.",
          hint: "I'm sure it is com ironia.",
          explanation: "Isso! Ele **não acredita** que seja um bom negócio.",
          correction: "A resposta é **He doesn't believe it's a good deal.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o mecânico responde?",
          lines: [
            { who: "Greg", speaker: 0, text: "Can you show me the old parts?" },
            { who: "Mechanic", speaker: 1, text: "Of course. Come with me, I'll show you everything." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn29S3.mp3"),
          options: ["Annoyed.", "Nervous.", "Reassuring."],
          correctAnswer: "Reassuring.",
          hint: "Of course e o tom tranquilo.",
          explanation: "Isso! Ele **tranquiliza** o cliente.",
          correction: "A resposta é **Reassuring.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mechanic",
          say: "I've been doing this for twenty years.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn29S4.mp3"),
          options: [
            "Twenty years is long.",
            "I believe you. I just want to understand.",
            "I'm a mechanic too.",
          ],
          correctAnswer: "I believe you. I just want to understand.",
          hint: "Ele ficou na defensiva.",
          explanation: "Acalmar a situação é a melhor resposta.",
          correction: "The best reply is **“I believe you. I just want to understand.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Greg",
          say: "So it's just the battery?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn29S5.mp3"),
          options: [
            "Yes, just the battery. Fifteen minutes.",
            "No, it's the battery.",
            "The battery is relieved.",
          ],
          correctAnswer: "Yes, just the battery. Fifteen minutes.",
          hint: "Ele está aliviado.",
          explanation: "Confirmar a boa notícia combina.",
          correction: "The best reply is **“Yes, just the battery. Fifteen minutes.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can I get a second opinion?",
          transcript: "Can I get a second **opinion**?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn29S6.mp3"),
          options: ["onion", "option", "opinion"],
          correctAnswer: "opinion",
          hint: "É outra avaliação.",
          explanation: "**Second opinion** = segunda opinião.",
          correction: "You heard: “Can I get a second **opinion**?”",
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

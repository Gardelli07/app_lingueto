import createLessonScreen from "../../LessonScreen";

// Negotiating salary (C1-C2), aula 2 (What they really mean: the polite no). Set 1 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o gerente realmente quer dizer?",
          lines: [
            { who: "Rachel", speaker: 0, text: "Could we revisit the remote work policy?" },
            { who: "Manager", speaker: 1, text: "That's certainly something we can keep in mind for the future." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn02S1.mp3"),
          options: [
            "He'll change the policy next week.",
            "He agrees completely.",
            "He didn't hear her.",
            "It's a polite no.",
          ],
          correctAnswer: "It's a polite no.",
          hint: "Keep in mind for the future raramente quer dizer sim.",
          explanation: "Isso! É um **não educado**.",
          correction: "A resposta é **It's a polite no.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a atitude da diretora?",
          lines: [
            { who: "Rachel", speaker: 0, text: "I'd like to discuss a raise." },
            { who: "Director", speaker: 1, text: "I hear you, and I think you've earned the conversation. Let's set up a time." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn02S2.mp3"),
          options: ["Dismissive.", "Open and positive.", "Annoyed.", "Sarcastic."],
          correctAnswer: "Open and positive.",
          hint: "You've earned the conversation.",
          explanation: "Isso! Ela está **aberta e positiva**.",
          correction: "A resposta é **Open and positive.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o colega insinua?",
          lines: [
            { who: "Rachel", speaker: 0, text: "They only offered three percent." },
            { who: "Colleague", speaker: 1, text: "Well, that's... a number." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn02S3.mp3"),
          options: [
            "The offer is disappointingly low.",
            "Three percent is excellent.",
            "He doesn't understand percentages.",
            "He got less.",
          ],
          correctAnswer: "The offer is disappointingly low.",
          hint: "Tom seco e a pausa.",
          explanation: "Isso! Ele acha a oferta **decepcionante**.",
          correction: "A resposta é **The offer is disappointingly low.**",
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
          say: "Let me see what I can do, but I can't promise anything.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn02S4.mp3"),
          options: [
            "Great, so it's a yes!",
            "Promise me now.",
            "I can't promise either.",
            "Understood. When could I expect an answer?",
          ],
          correctAnswer: "Understood. When could I expect an answer?",
          hint: "Ele não prometeu nada. Peça um prazo.",
          explanation: "Pedir um prazo mantém o assunto vivo.",
          correction: "The best reply is **“Understood. When could I expect an answer?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Director",
          say: "Your numbers this quarter speak for themselves.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn02S5.mp3"),
          options: [
            "Numbers can't speak.",
            "I'm sorry about them.",
            "Thank you. That's actually why I wanted to talk about compensation.",
            "Thanks, bye.",
          ],
          correctAnswer: "Thank you. That's actually why I wanted to talk about compensation.",
          hint: "É o momento ideal para pedir aumento.",
          explanation: "Aproveitar o elogio para negociar é estratégico.",
          correction: "The best reply is **“Thank you. That's actually why I wanted to talk about compensation.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's table this for now.",
          transcript: "Let's **table** this for now.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn02S6.mp3"),
          options: ["cable", "tablet", "table"],
          correctAnswer: "table",
          hint: "Table (verbo) aqui = adiar o assunto.",
          explanation: "**Table this** = deixar o assunto para depois.",
          correction: "You heard: “Let's **table** this for now.”",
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

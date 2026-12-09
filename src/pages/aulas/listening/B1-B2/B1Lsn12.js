import createLessonScreen from "../../LessonScreen";

// Travel problems (B1-B2), aula 2 (Gate change announcement). Set 3 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Que tipo de áudio é este?",
          lines: [
            { who: "Voice", speaker: 0, text: "Attention passengers on flight 818 to Seattle. Your departure gate has changed to B22." },
            { who: "Nick", speaker: 1, text: "B22? That's on the other side of the airport!" },
            { who: "Voice", speaker: 0, text: "Boarding will begin in fifteen minutes." },
            { who: "Nick", speaker: 1, text: "I need to run." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn12S1.mp3"),
          options: [
            "A gate change announcement.",
            "A flight cancellation.",
            "A security alert.",
          ],
          correctAnswer: "A gate change announcement.",
          hint: "Ouça has changed.",
          explanation: "Isso! Um aviso de **mudança de portão**.",
          correction: "A resposta é **A gate change announcement.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o novo portão?",
          lines: [
            { who: "Voice", speaker: 0, text: "Attention passengers on flight 818 to Seattle. Your departure gate has changed to B22." },
            { who: "Nick", speaker: 1, text: "B22? That's on the other side of the airport!" },
            { who: "Voice", speaker: 0, text: "Boarding will begin in fifteen minutes." },
            { who: "Nick", speaker: 1, text: "I need to run." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn12S2.mp3"),
          options: ["B12.", "D22.", "B22."],
          correctAnswer: "B22.",
          hint: "Ouça a letra e o número.",
          explanation: "Isso! **B22**.",
          correction: "A resposta é **B22.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto tempo falta para o embarque?",
          lines: [
            { who: "Voice", speaker: 0, text: "Attention passengers on flight 818 to Seattle. Your departure gate has changed to B22." },
            { who: "Nick", speaker: 1, text: "B22? That's on the other side of the airport!" },
            { who: "Voice", speaker: 0, text: "Boarding will begin in fifteen minutes." },
            { who: "Nick", speaker: 1, text: "I need to run." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn12S3.mp3"),
          options: ["Fifty minutes.", "Fifteen minutes.", "Five minutes."],
          correctAnswer: "Fifteen minutes.",
          hint: "Ouça o último aviso.",
          explanation: "Isso! **Fifteen minutes**.",
          correction: "A resposta é **Fifteen minutes.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Woman",
          say: "Excuse me, is this the line for B22?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn12S4.mp3"),
          options: ["Yes, it is. The flight to Seattle.", "No, I'm in line.", "It's 818."],
          correctAnswer: "Yes, it is. The flight to Seattle.",
          hint: "Ela quer confirmar a fila.",
          explanation: "Confirmar e dar o destino ajuda.",
          correction: "The best reply is **“Yes, it is. The flight to Seattle.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please have your boarding pass ready.",
          transcript: "Please have your boarding pass **ready**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn12S5.mp3"),
          options: ["red", "reading", "ready"],
          correctAnswer: "ready",
          hint: "Quer dizer pronto.",
          explanation: "**Ready** = pronto.",
          correction: "You heard: “Please have your boarding pass **ready**.”",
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
          say: "This is the final boarding call.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn12S6.mp3"),
          options: [
            "This is the final boarding gate.",
            "This is the final boarding call.",
            "This is the first boarding call.",
          ],
          correctAnswer: "This is the final boarding call.",
          hint: "É a última chamada.",
          explanation: "**Final boarding call** = última chamada.",
          correction: "You heard: **“This is the final boarding call.”**",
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

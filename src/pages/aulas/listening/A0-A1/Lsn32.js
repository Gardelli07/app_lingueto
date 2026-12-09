import createLessonScreen from "../../LessonScreen";

// Phone calls (A0-A1), aula 1 (Booking a table). Set 7 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Para quantas pessoas é a mesa?",
          lines: [
            { who: "Waiter", speaker: 0, text: "Rosa's Kitchen, how can I help you?" },
            { who: "Anna", speaker: 1, text: "Hi, I'd like a table for four tonight." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn32S1.mp3"),
          options: ["Two people.", "Fourteen people.", "Four people."],
          correctAnswer: "Four people.",
          hint: "Ela diz o número depois de table for.",
          explanation: "Isso! **A table for four** = mesa para quatro.",
          correction: "A resposta é **Four people.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waiter",
          say: "What time?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn32S2.mp3"),
          options: ["For four people.", "At eight, please.", "Tonight is fine."],
          correctAnswer: "At eight, please.",
          hint: "Ele quer um horário.",
          explanation: "**At eight** = às oito.",
          correction: "The best reply is **“At eight, please.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can I have your name, please?",
          transcript: "Can I have your **name**, please?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn32S3.mp3"),
          options: ["name", "number", "game"],
          correctAnswer: "name",
          hint: "Ele quer saber como você se chama.",
          explanation: "**Your name** = seu nome.",
          correction: "You heard: “Can I have your **name**, please?”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A que horas a Anna reservou?",
          lines: [
            { who: "Waiter", speaker: 0, text: "We have a table at seven or at nine." },
            { who: "Anna", speaker: 1, text: "Nine is perfect." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn32S4.mp3"),
          options: ["At seven.", "At five.", "At nine."],
          correctAnswer: "At nine.",
          hint: "Ela escolhe uma das opções.",
          explanation: "Isso! **Nine is perfect**.",
          correction: "A resposta é **At nine.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waiter",
          say: "See you tonight!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn32S5.mp3"),
          options: ["Good morning!", "See you. Bye!", "Yes, a table."],
          correctAnswer: "See you. Bye!",
          hint: "Ele está se despedindo.",
          explanation: "**See you. Bye!** encerra a ligação.",
          correction: "The best reply is **“See you. Bye!”**",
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
          say: "I'd like to book a table.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn32S6.mp3"),
          options: [
            "I'd like to book a table.",
            "I'd like a book on the table.",
            "I'd like to cook at the table.",
          ],
          correctAnswer: "I'd like to book a table.",
          hint: "É um pedido de reserva.",
          explanation: "**Book a table** = reservar uma mesa.",
          correction: "You heard: **“I'd like to book a table.”**",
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

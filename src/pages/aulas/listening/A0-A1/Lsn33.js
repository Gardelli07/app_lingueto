import createLessonScreen from "../../LessonScreen";

// Phone calls (A0-A1), aula 2 (Leaving a message). Set 7 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quem está ligando?",
          lines: [
            { who: "Voice", speaker: 0, text: "Hi, you've reached Sarah. Please leave a message." },
            { who: "Tom", speaker: 1, text: "Hi Sarah, it's Tom. Call me back, please." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn33S1.mp3"),
          options: ["Sarah.", "Tom.", "Tim."],
          correctAnswer: "Tom.",
          hint: "Quem deixa o recado é quem liga.",
          explanation: "Isso! A **Sarah** não atendeu, e o **Tom** deixou recado.",
          correction: "A resposta é **Tom.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Receptionist",
          say: "She's not here. Can I take a message?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn33S2.mp3"),
          options: ["Yes, please tell her Tom called.", "No, I'm here.", "Yes, it's a phone."],
          correctAnswer: "Yes, please tell her Tom called.",
          hint: "Ela oferece anotar um recado.",
          explanation: "**Tell her Tom called** = Diga a ela que o Tom ligou.",
          correction: "The best reply is **“Yes, please tell her Tom called.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please call me back after five.",
          transcript: "Please call me **back** after five.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn33S3.mp3"),
          options: ["bag", "black", "back"],
          correctAnswer: "back",
          hint: "Call back = retornar a ligação.",
          explanation: "**Call me back** = me ligue de volta.",
          correction: "You heard: “Please call me **back** after five.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando a Sarah deve ligar?",
          lines: [
            { who: "Tom", speaker: 0, text: "Hi Sarah, it's Tom. Call me back tomorrow morning." },
            { who: "Voice", speaker: 1, text: "Thank you. Your message was saved." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn33S4.mp3"),
          options: ["Tonight.", "Tomorrow morning.", "Today at noon."],
          correctAnswer: "Tomorrow morning.",
          hint: "Ouça o tempo depois de Call me back.",
          explanation: "Isso! **Tomorrow morning** = amanhã de manhã.",
          correction: "A resposta é **Tomorrow morning.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Sarah",
          say: "Hi Tom! I got your message.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn33S5.mp3"),
          options: [
            "Great! Thanks for calling back.",
            "Leave a message, please.",
            "I'm not here.",
          ],
          correctAnswer: "Great! Thanks for calling back.",
          hint: "Ela está retornando a ligação.",
          explanation: "**Thanks for calling back** = Obrigado por retornar.",
          correction: "The best reply is **“Great! Thanks for calling back.”**",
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
          say: "Sorry, I missed your call.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn33S6.mp3"),
          options: [
            "Sorry, I miss your car.",
            "Sorry, I made your call.",
            "Sorry, I missed your call.",
          ],
          correctAnswer: "Sorry, I missed your call.",
          hint: "Ela não conseguiu atender.",
          explanation: "**Missed your call** = perdi sua ligação.",
          correction: "You heard: **“Sorry, I missed your call.”**",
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

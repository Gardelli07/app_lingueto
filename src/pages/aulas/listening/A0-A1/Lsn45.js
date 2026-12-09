import createLessonScreen from "../../LessonScreen";

// Home & neighbors (A0-A1), aula 4 (Roommates arguing). Set 9 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Zoe está?",
          lines: [
            { who: "Zoe", speaker: 0, text: "You didn't wash the dishes again!" },
            { who: "Max", speaker: 1, text: "Sorry, I forgot." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn45S1.mp3"),
          options: ["Happy.", "Annoyed.", "Tired."],
          correctAnswer: "Annoyed.",
          hint: "Again mostra que é sempre a mesma coisa.",
          explanation: "Isso! Ela está **irritada**.",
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
          question: "O que o Max quer dizer?",
          lines: [
            { who: "Zoe", speaker: 0, text: "Can you clean the bathroom today?" },
            { who: "Max", speaker: 1, text: "Oh yes, my favorite thing to do." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn45S2.mp3"),
          options: ["He doesn't want to clean.", "He loves cleaning.", "He cleaned yesterday."],
          correctAnswer: "He doesn't want to clean.",
          hint: "Favorite thing com ironia quer dizer o contrário.",
          explanation: "Isso! Ele **não quer** limpar.",
          correction: "A resposta é **He doesn't want to clean.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Max se sente no final?",
          lines: [
            { who: "Zoe", speaker: 0, text: "OK, I'll do it this time." },
            { who: "Max", speaker: 1, text: "Really? Thank you so much!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn45S3.mp3"),
          options: ["Angry.", "Sad.", "Relieved."],
          correctAnswer: "Relieved.",
          hint: "Ele agradece muito.",
          explanation: "Isso! Ele ficou **aliviado**.",
          correction: "A resposta é **Relieved.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Zoe",
          say: "Where is my charger?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn45S4.mp3"),
          options: [
            "It's a charger.",
            "Sorry, it's in my room. I'll get it.",
            "Yes, it's yours.",
          ],
          correctAnswer: "Sorry, it's in my room. I'll get it.",
          hint: "Ela procura o carregador e está frustrada.",
          explanation: "Pedir desculpas e devolver resolve.",
          correction: "The best reply is **“Sorry, it's in my room. I'll get it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Max",
          say: "I made dinner for us!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn45S5.mp3"),
          options: ["Wow, thanks! It smells great.", "I'm sorry.", "It's my room."],
          correctAnswer: "Wow, thanks! It smells great.",
          hint: "Ele fez o jantar.",
          explanation: "Agradecer e elogiar combina.",
          correction: "The best reply is **“Wow, thanks! It smells great.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Whose turn is it to cook?",
          transcript: "Whose **turn** is it to cook?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn45S6.mp3"),
          options: ["town", "tune", "turn"],
          correctAnswer: "turn",
          hint: "Turn = a vez de alguém.",
          explanation: "**Whose turn?** = De quem é a vez?",
          correction: "You heard: “Whose **turn** is it to cook?”",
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

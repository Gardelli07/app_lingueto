import createLessonScreen from "../../LessonScreen";

// Hotel (A0-A1), aula 4 (The guest complains). Set 6 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a hóspede se sente?",
          lines: [
            { who: "Claire", speaker: 0, text: "My room is next to the elevator. It's so noisy!" },
            { who: "Receptionist", speaker: 1, text: "I'm sorry. Let me check." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn30S1.mp3"),
          options: ["Excited.", "Annoyed.", "Scared."],
          correctAnswer: "Annoyed.",
          hint: "Ouça o tom e a palavra noisy.",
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
          question: "O que a Claire quer dizer?",
          lines: [
            { who: "Receptionist", speaker: 0, text: "How's the view from your room?" },
            { who: "Claire", speaker: 1, text: "Amazing. I can see the parking lot." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn30S2.mp3"),
          options: ["The view is bad.", "The view is amazing.", "She likes parking lots."],
          correctAnswer: "The view is bad.",
          hint: "Amazing com ironia quer dizer o contrário.",
          explanation: "Isso! **Amazing** foi irônico.",
          correction: "A resposta é **The view is bad.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o recepcionista responde?",
          lines: [
            { who: "Claire", speaker: 0, text: "Can I change rooms?" },
            { who: "Receptionist", speaker: 1, text: "Of course! Room 810 is quiet and has a great view." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn30S3.mp3"),
          options: ["Angrily.", "Sadly.", "Kindly."],
          correctAnswer: "Kindly.",
          hint: "Of course e o tom dele ajudam.",
          explanation: "Isso! Ele responde com **gentileza**.",
          correction: "A resposta é **Kindly.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Claire",
          say: "The Wi-Fi doesn't work!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn30S4.mp3"),
          options: [
            "Great! Thank you.",
            "I'm sorry. Let me call someone.",
            "It's on the fifth floor.",
          ],
          correctAnswer: "I'm sorry. Let me call someone.",
          hint: "Ela tem um problema.",
          explanation: "Pedir desculpas e ajudar é a melhor resposta.",
          correction: "The best reply is **“I'm sorry. Let me call someone.”**",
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
          say: "Good news! We have a better room for you.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn30S5.mp3"),
          options: ["Oh, thank you so much!", "Oh no, I'm sorry.", "My room is noisy."],
          correctAnswer: "Oh, thank you so much!",
          hint: "É uma boa notícia.",
          explanation: "**Thank you so much** combina com a boa notícia.",
          correction: "The best reply is **“Oh, thank you so much!”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's so noisy at night.",
          transcript: "It's so **noisy** at night.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn30S6.mp3"),
          options: ["nosy", "nice", "noisy"],
          correctAnswer: "noisy",
          hint: "Quer dizer barulhento.",
          explanation: "**Noisy** = barulhento.",
          correction: "You heard: “It's so **noisy** at night.”",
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

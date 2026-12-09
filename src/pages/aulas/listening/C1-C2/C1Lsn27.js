import createLessonScreen from "../../LessonScreen";

// Sarcasm & humor (C1-C2), aula 2 (Deadpan jokes). Set 6 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O Callum está falando sério?",
          lines: [
            { who: "Ava", speaker: 0, text: "How was the dentist?" },
            { who: "Callum", speaker: 1, text: "Delightful. I'm thinking of going back for fun." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn27S1.mp3"),
          options: [
            "Yes, he loves the dentist.",
            "No, it's dry humor.",
            "He's angry.",
            "He's crying.",
          ],
          correctAnswer: "No, it's dry humor.",
          hint: "Going back for fun.",
          explanation: "Isso! É **humor seco**.",
          correction: "A resposta é **No, it's dry humor.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Ava quer dizer?",
          lines: [
            { who: "Callum", speaker: 0, text: "My cooking is legendary." },
            { who: "Ava", speaker: 1, text: "It is. People still talk about the fire." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn27S2.mp3"),
          options: [
            "His cooking is bad.",
            "His cooking is famous for being good.",
            "There was a real compliment.",
            "She loves fire.",
          ],
          correctAnswer: "His cooking is bad.",
          hint: "People still talk about the fire.",
          explanation: "Isso! A comida dele é **ruim**.",
          correction: "A resposta é **His cooking is bad.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Callum reage à piada?",
          lines: [
            { who: "Ava", speaker: 0, text: "I'm on a seafood diet. I see food and I eat it." },
            { who: "Callum", speaker: 1, text: "That's terrible. I love it." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn27S3.mp3"),
          options: [
            "He's offended.",
            "He doesn't get it.",
            "He's bored.",
            "He finds it funny despite being bad.",
          ],
          correctAnswer: "He finds it funny despite being bad.",
          hint: "Chuckles e I love it.",
          explanation: "Isso! Ele acha **engraçada mesmo sendo ruim**.",
          correction: "A resposta é **He finds it funny despite being bad.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Callum",
          say: "I'm not lazy. I'm in energy-saving mode.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn27S4.mp3"),
          options: [
            "Energy is saved.",
            "You're lazy.",
            "Ha! Like a phone on low battery.",
            "Mode is a word.",
          ],
          correctAnswer: "Ha! Like a phone on low battery.",
          hint: "É uma piada.",
          explanation: "Completar a piada mostra que você entendeu.",
          correction: "The best reply is **“Ha! Like a phone on low battery.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Ava",
          say: "You're hilarious, you know that?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn27S5.mp3"),
          options: ["Yes, hilarious.", "I try.", "I know that.", "Thanks, bye."],
          correctAnswer: "I try.",
          hint: "Ela elogia seu humor.",
          explanation: "**I try** é uma resposta modesta e engraçada.",
          correction: "The best reply is **“I try.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "He has a very dry sense of humor.",
          transcript: "He has a very **dry** sense of humor.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn27S6.mp3"),
          options: ["drive", "dried", "dry"],
          correctAnswer: "dry",
          hint: "Dry humor = humor seco.",
          explanation: "**Dry sense of humor** = humor seco.",
          correction: "You heard: “He has a very **dry** sense of humor.”",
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

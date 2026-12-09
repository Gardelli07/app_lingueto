import createLessonScreen from "../../LessonScreen";

// Social media (B1-B2), aula 3 (Sincere vs sarcastic comment). Set 12 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O comentário do Leo é sincero?",
          lines: [
            { who: "Hannah", speaker: 0, text: "I cut my hair myself!" },
            { who: "Leo", speaker: 1, text: "Wow. Very... brave." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn58S1.mp3"),
          options: ["Yes, very sincere.", "He's angry.", "No, it's sarcastic."],
          correctAnswer: "No, it's sarcastic.",
          hint: "A pausa e o tom irônico.",
          explanation: "Isso! Foi **sarcástico**.",
          correction: "A resposta é **No, it's sarcastic.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O comentário da Rachel é sincero?",
          lines: [
            { who: "Hannah", speaker: 0, text: "I made this cake from scratch." },
            { who: "Rachel", speaker: 1, text: "Wow, it looks amazing! You have to teach me." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn58S2.mp3"),
          options: ["No, she's sarcastic.", "Yes, she's sincere.", "She's bored."],
          correctAnswer: "Yes, she's sincere.",
          hint: "Ela pede para aprender.",
          explanation: "Isso! Ela é **sincera**.",
          correction: "A resposta é **Yes, she's sincere.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Leo realmente acha?",
          lines: [
            { who: "Hannah", speaker: 0, text: "I posted fifty selfies today." },
            { who: "Leo", speaker: 1, text: "Great. Fifty. Just what the world needed." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn58S3.mp3"),
          options: [
            "He thinks it's too many.",
            "He loves the selfies.",
            "He wants more selfies.",
          ],
          correctAnswer: "He thinks it's too many.",
          hint: "Tom seco e irônico.",
          explanation: "Isso! Ele acha **demais**.",
          correction: "A resposta é **He thinks it's too many.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Rachel",
          say: "Your video really helped me. Thank you.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn58S4.mp3"),
          options: [
            "Helped is a word.",
            "You're sarcastic.",
            "That means a lot. Thank you for watching!",
          ],
          correctAnswer: "That means a lot. Thank you for watching!",
          hint: "Ela agradece sinceramente.",
          explanation: "**That means a lot** = isso significa muito.",
          correction: "The best reply is **“That means a lot. Thank you for watching!”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Leo",
          say: "Oh, another dance video. Shocking.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn58S5.mp3"),
          options: [
            "Thank you for the compliment!",
            "Ha! OK, I'll try something new.",
            "Yes, it's shocking news.",
          ],
          correctAnswer: "Ha! OK, I'll try something new.",
          hint: "Ele está ironizando.",
          explanation: "Responder com bom humor é a melhor saída.",
          correction: "The best reply is **“Ha! OK, I'll try something new.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Oh, very original.",
          transcript: "Oh, very **original**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn58S6.mp3"),
          options: ["original", "oriental", "origin"],
          correctAnswer: "original",
          hint: "Quer dizer original.",
          explanation: "Com ironia, **very original** quer dizer nada original.",
          correction: "You heard: “Oh, very **original**.”",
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

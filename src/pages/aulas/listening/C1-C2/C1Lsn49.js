import createLessonScreen from "../../LessonScreen";

// Medical conversations (C1-C2), aula 4 (Reassuring vs worrying). Set 10 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o médico soa?",
          lines: [
            { who: "Vera", speaker: 0, text: "Is it something serious?" },
            { who: "Doctor", speaker: 1, text: "It's very common, and very treatable. You're in good hands." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn49S1.mp3"),
          options: ["Worried.", "Annoyed.", "Rushed.", "Reassuring."],
          correctAnswer: "Reassuring.",
          hint: "You're in good hands.",
          explanation: "Isso! **Tranquilizador**.",
          correction: "A resposta é **Reassuring.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Vera se sente?",
          lines: [
            { who: "Vera", speaker: 0, text: "The results came back, and they want to see me again. That's bad, right?" },
            { who: "Husband", speaker: 1, text: "Not necessarily." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn49S2.mp3"),
          options: ["Excited.", "Bored.", "Anxious.", "Angry."],
          correctAnswer: "Anxious.",
          hint: "Ouça o tom e That's bad, right?",
          explanation: "Isso! **Ansiosa**.",
          correction: "A resposta é **Anxious.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o tom do segundo médico sugere?",
          lines: [
            { who: "Vera", speaker: 0, text: "Should I be worried?" },
            { who: "Doctor", speaker: 1, text: "Let's not jump to conclusions until the biopsy is back." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn49S3.mp3"),
          options: [
            "He's sure it's nothing.",
            "He's being careful, not giving false hope.",
            "He's sure it's serious.",
            "He's being sarcastic.",
          ],
          correctAnswer: "He's being careful, not giving false hope.",
          hint: "Not jump to conclusions.",
          explanation: "Isso! Ele é **cauteloso**.",
          correction: "A resposta é **He's being careful, not giving false hope.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Vera",
          say: "I can't stop thinking about the worst case.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn49S4.mp3"),
          options: [
            "That's natural. Let's take it one step at a time.",
            "The worst case is bad.",
            "Stop thinking.",
            "Me neither.",
          ],
          correctAnswer: "That's natural. Let's take it one step at a time.",
          hint: "Ela está angustiada.",
          explanation: "Acolher e trazer foco ao presente ajuda.",
          correction: "The best reply is **“That's natural. Let's take it one step at a time.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Doctor",
          say: "The surgery went perfectly.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn49S5.mp3"),
          options: [
            "Perfectly?",
            "Surgery is going.",
            "OK, bye.",
            "Thank you so much, doctor. That's such a relief.",
          ],
          correctAnswer: "Thank you so much, doctor. That's such a relief.",
          hint: "Uma ótima notícia.",
          explanation: "Agradecer com alívio é natural.",
          correction: "The best reply is **“Thank you so much, doctor. That's such a relief.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You're in good hands.",
          transcript: "You're in good **hands**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn49S6.mp3"),
          options: ["hands", "hens", "hounds"],
          correctAnswer: "hands",
          hint: "In good hands = em boas mãos.",
          explanation: "**In good hands** = em boas mãos.",
          correction: "You heard: “You're in good **hands**.”",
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

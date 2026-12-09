import createLessonScreen from "../../LessonScreen";

// Sarcasm & humor (C1-C2), aula 3 (Getting the joke). Set 6 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "O que está acontecendo?",
          lines: [
            { who: "Callum", speaker: 0, text: "Why don't scientists trust atoms?" },
            { who: "Ava", speaker: 1, text: "I don't know, why?" },
            { who: "Callum", speaker: 0, text: "Because they make up everything!" },
            { who: "Ava", speaker: 1, text: "OK, that's actually clever." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn28S1.mp3"),
          options: [
            "Callum is telling a joke.",
            "They're in a science class.",
            "Ava is angry.",
            "They're discussing a study.",
          ],
          correctAnswer: "Callum is telling a joke.",
          hint: "Pergunta e resposta com trocadilho.",
          explanation: "Isso! Ele está **contando uma piada**.",
          correction: "A resposta é **Callum is telling a joke.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o trocadilho?",
          lines: [
            { who: "Callum", speaker: 0, text: "Why don't scientists trust atoms?" },
            { who: "Ava", speaker: 1, text: "I don't know, why?" },
            { who: "Callum", speaker: 0, text: "Because they make up everything!" },
            { who: "Ava", speaker: 1, text: "OK, that's actually clever." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn28S2.mp3"),
          options: [
            "Atoms = a type of scientist.",
            "Trust = a type of atom.",
            "There's no wordplay.",
            "Make up = form AND invent.",
          ],
          correctAnswer: "Make up = form AND invent.",
          hint: "Make up tem dois sentidos.",
          explanation: "Isso! **Make up** = compor e inventar.",
          correction: "A resposta é **Make up = form AND invent.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Ava acha da piada?",
          lines: [
            { who: "Callum", speaker: 0, text: "Why don't scientists trust atoms?" },
            { who: "Ava", speaker: 1, text: "I don't know, why?" },
            { who: "Callum", speaker: 0, text: "Because they make up everything!" },
            { who: "Ava", speaker: 1, text: "OK, that's actually clever." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn28S3.mp3"),
          options: ["Offensive.", "Boring.", "Surprisingly clever.", "Confusing."],
          correctAnswer: "Surprisingly clever.",
          hint: "Actually clever.",
          explanation: "Isso! **Inteligente, surpreendentemente**.",
          correction: "A resposta é **Surprisingly clever.**",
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
          say: "Get it?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn28S4.mp3"),
          options: [
            "Get what?",
            "Got it! Very punny.",
            "I'm getting it tomorrow.",
            "No, I got it last week.",
          ],
          correctAnswer: "Got it! Very punny.",
          hint: "Ele pergunta se você entendeu.",
          explanation: "**Punny** = cheio de trocadilho (pun).",
          correction: "The best reply is **“Got it! Very punny.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Because they make up everything!",
          transcript: "Because they **make** up everything!",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn28S5.mp3"),
          options: ["make", "take", "made"],
          correctAnswer: "make",
          hint: "Make up = inventar.",
          explanation: "**Make up** = inventar / compor.",
          correction: "You heard: “Because they **make** up everything!”",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I don't get it.",
          real: "I don't geddit.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn28S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn28S6R.mp3"),
          options: ["I don't forget it.", "I did get it.", "I don't get in.", "I don't get it."],
          correctAnswer: "I don't get it.",
          reductions: [["get it", "geddit"]],
          hint: "Get it vira geddit.",
          explanation: "**I don't get it** = não entendi.",
          correction: "You heard: **“I don't get it.”**",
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

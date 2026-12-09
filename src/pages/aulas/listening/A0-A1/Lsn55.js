import createLessonScreen from "../../LessonScreen";

// Weekend plans (A0-A1), aula 4 (Excited vs bored). Set 11 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Megan se sente?",
          lines: [
            { who: "Leo", speaker: 0, text: "We have tickets to the concert!" },
            { who: "Megan", speaker: 1, text: "No way! That's amazing!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn55S1.mp3"),
          options: ["Excited.", "Bored.", "Angry."],
          correctAnswer: "Excited.",
          hint: "Ouça o tom e That's amazing.",
          explanation: "Isso! Ela está **animada**.",
          correction: "A resposta é **Excited.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o Leo se sente?",
          lines: [
            { who: "Megan", speaker: 0, text: "Let's watch the golf on TV all day." },
            { who: "Leo", speaker: 1, text: "Oh... OK. Golf. Great." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn55S2.mp3"),
          options: ["Excited.", "Scared.", "Bored."],
          correctAnswer: "Bored.",
          hint: "O tom dele é sem energia.",
          explanation: "Isso! Ele está **entediado**.",
          correction: "A resposta é **Bored.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Megan quer dizer?",
          lines: [
            { who: "Leo", speaker: 0, text: "It's raining. No beach today." },
            { who: "Megan", speaker: 1, text: "Oh, wonderful." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn55S3.mp3"),
          options: [
            "She loves rain.",
            "She's disappointed.",
            "She wants to go to the beach in the rain.",
          ],
          correctAnswer: "She's disappointed.",
          hint: "Wonderful com ironia.",
          explanation: "Isso! Ela está **decepcionada**.",
          correction: "A resposta é **She's disappointed.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Megan",
          say: "I got the tickets!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn55S4.mp3"),
          options: ["Yay! I can't wait!", "Oh no, I'm sorry.", "It's raining."],
          correctAnswer: "Yay! I can't wait!",
          hint: "Ela tem uma boa notícia.",
          explanation: "**I can't wait!** = Mal posso esperar!",
          correction: "The best reply is **“Yay! I can't wait!”**",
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
          say: "This movie is so long...",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn55S5.mp3"),
          options: ["Yes, I love it too!", "It's a movie.", "Do you want to leave?"],
          correctAnswer: "Do you want to leave?",
          hint: "Ele está entediado.",
          explanation: "Oferecer sair combina com o tédio dele.",
          correction: "The best reply is **“Do you want to leave?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That sounds like fun!",
          transcript: "That sounds like **fun**!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn55S6.mp3"),
          options: ["fan", "fun", "phone"],
          correctAnswer: "fun",
          hint: "É o que você diz de um plano bom.",
          explanation: "**Sounds like fun** = parece divertido.",
          correction: "You heard: “That sounds like **fun**!”",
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

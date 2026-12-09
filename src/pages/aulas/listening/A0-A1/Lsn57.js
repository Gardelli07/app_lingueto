import createLessonScreen from "../../LessonScreen";

// Small talk (A0-A1), aula 1 (Chat in the elevator). Set 12 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como está o tempo?",
          lines: [
            { who: "Linda", speaker: 0, text: "Beautiful day today!" },
            { who: "Paul", speaker: 1, text: "Yes, it's so sunny and warm." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn57S1.mp3"),
          options: ["Rainy and cold.", "Sunny and warm.", "Cloudy and cold."],
          correctAnswer: "Sunny and warm.",
          hint: "Ouça os adjetivos do Paul.",
          explanation: "Isso! **Sunny and warm** = ensolarado e quente.",
          correction: "A resposta é **Sunny and warm.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Which floor?",
          transcript: "Which **floor**?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn57S2.mp3"),
          options: ["floor", "four", "flower"],
          correctAnswer: "floor",
          hint: "É o andar do elevador.",
          explanation: "**Which floor?** = Qual andar?",
          correction: "You heard: “Which **floor**?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Linda",
          say: "How was your weekend?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn57S3.mp3"),
          options: ["It's Monday.", "I'm on the fifth floor.", "Great, thanks! And yours?"],
          correctAnswer: "Great, thanks! And yours?",
          hint: "Ela puxa assunto.",
          explanation: "Devolver a pergunta com **And yours?** é educado.",
          correction: "The best reply is **“Great, thanks! And yours?”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Onde eles estão?",
          lines: [
            { who: "Paul", speaker: 0, text: "Going up?" },
            { who: "Linda", speaker: 1, text: "Yes, seventh floor, please." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn57S4.mp3"),
          options: ["On a bus.", "In an elevator.", "In a park."],
          correctAnswer: "In an elevator.",
          hint: "Going up e andar.",
          explanation: "Exato! No **elevador**.",
          correction: "A resposta é **In an elevator.**",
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
          say: "Have a nice day!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn57S5.mp3"),
          options: ["Have a nice day!", "Have a nice date!", "Have a nice stay!"],
          correctAnswer: "Have a nice day!",
          hint: "É uma despedida.",
          explanation: "**Have a nice day!** = Tenha um bom dia!",
          correction: "You heard: **“Have a nice day!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Are you going to the meeting?",
          real: "Ya gonna go to the meeting?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn57S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn57S6R.mp3"),
          options: [
            "Are you going to the market?",
            "Did you go to the meeting?",
            "Are you going to the meeting?",
          ],
          correctAnswer: "Are you going to the meeting?",
          reductions: [["are you", "ya"], ["going to", "gonna"]],
          hint: "Are you some quase todo.",
          explanation: "Muito bem!",
          correction: "You heard: **“Are you going to the meeting?”**",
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

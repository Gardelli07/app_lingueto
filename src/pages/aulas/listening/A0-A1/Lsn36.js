import createLessonScreen from "../../LessonScreen";

// Phone calls (A0-A1), aula 5 (Review of the set). Set 7 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o Joe ligou?",
          lines: [
            { who: "Joe", speaker: 0, text: "Hi, I'm calling about the apartment for rent." },
            { who: "Woman", speaker: 1, text: "Oh yes, it's still available." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn36S1.mp3"),
          options: ["To book a table.", "To ask about an apartment.", "To leave a message."],
          correctAnswer: "To ask about an apartment.",
          hint: "Ouça I'm calling about.",
          explanation: "Isso! Ele liga **sobre o apartamento**.",
          correction: "A resposta é **To ask about an apartment.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Sorry, wrong number.",
          transcript: "Sorry, **wrong** number.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn36S2.mp3"),
          options: ["wrong", "long", "ring"],
          correctAnswer: "wrong",
          hint: "É quando a pessoa ligou para o número errado.",
          explanation: "**Wrong number** = número errado.",
          correction: "You heard: “Sorry, **wrong** number.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Woman",
          say: "Who's calling, please?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn36S3.mp3"),
          options: ["I'm calling you.", "It's 555-0148.", "It's Joe Parker."],
          correctAnswer: "It's Joe Parker.",
          hint: "Ela quer saber quem é.",
          explanation: "Diga seu nome: **It's Joe Parker**.",
          correction: "The best reply is **“It's Joe Parker.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to text you later.",
          real: "I'm gonna text ya later.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn36S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn36S4R.mp3"),
          options: [
            "I'm going to call you later.",
            "I'm going to text you later.",
            "I texted you later.",
          ],
          correctAnswer: "I'm going to text you later.",
          reductions: [["going to", "gonna"], ["you", "ya"]],
          hint: "Going to vira gonna, you vira ya.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm going to text you later.”**",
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
          say: "The battery is dying.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn36S5.mp3"),
          options: ["The battery is dying.", "The battery is drying.", "The battery is dirty."],
          correctAnswer: "The battery is dying.",
          hint: "O celular vai desligar.",
          explanation: "**The battery is dying** = a bateria está acabando.",
          correction: "You heard: **“The battery is dying.”**",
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
          question: "O que está acontecendo?",
          lines: [
            { who: "Joe", speaker: 0, text: "Hello? Hello? Can you hear me?" },
            { who: "Woman", speaker: 1, text: "Sorry, you're breaking up." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn36S6.mp3"),
          options: ["Joe is very happy.", "They are in a meeting.", "The connection is bad."],
          correctAnswer: "The connection is bad.",
          hint: "Breaking up numa ligação quer dizer que a voz está cortando.",
          explanation: "Isso! A **ligação está ruim**.",
          correction: "A resposta é **The connection is bad.**",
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

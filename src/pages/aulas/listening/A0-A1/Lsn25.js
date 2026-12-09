import createLessonScreen from "../../LessonScreen";

// Airport (A0-A1), aula 4 (Delayed flight, annoyed passengers). Set 5 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o passageiro se sente?",
          lines: [
            { who: "Agent", speaker: 0, text: "Sorry, your flight is delayed two hours." },
            { who: "Jake", speaker: 1, text: "Two hours? Again?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn25S1.mp3"),
          options: ["He's frustrated.", "He's happy.", "He's sleepy."],
          correctAnswer: "He's frustrated.",
          hint: "Ouça o tom de voz dele.",
          explanation: "Isso! Ele está **frustrado**: Again?",
          correction: "A resposta é **He's frustrated.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Lucy quer dizer?",
          lines: [
            { who: "Jake", speaker: 0, text: "The flight is delayed again." },
            { who: "Lucy", speaker: 1, text: "Perfect. Just perfect." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn25S2.mp3"),
          options: [
            "She thinks it's perfect.",
            "She wants to stay.",
            "She's unhappy about the delay.",
          ],
          correctAnswer: "She's unhappy about the delay.",
          hint: "Perfect com tom irônico quer dizer o contrário.",
          explanation: "Isso! **Perfect** foi irônico: ela não gostou.",
          correction: "A resposta é **She's unhappy about the delay.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a atendente fala?",
          lines: [
            { who: "Jake", speaker: 0, text: "When is the next flight?" },
            { who: "Agent", speaker: 1, text: "Don't worry, sir. There's another one at six." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn25S3.mp3"),
          options: ["Angry.", "Calm and kind.", "Sad."],
          correctAnswer: "Calm and kind.",
          hint: "Don't worry ajuda a pista.",
          explanation: "Isso! Ela fala de um jeito **calmo e gentil**.",
          correction: "A resposta é **Calm and kind.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Agent",
          say: "I'm so sorry for the delay.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn25S4.mp3"),
          options: [
            "It's OK. It's not your fault.",
            "Yes, it's delayed.",
            "I'm sorry too, thank you.",
          ],
          correctAnswer: "It's OK. It's not your fault.",
          hint: "Ela está pedindo desculpas.",
          explanation: "**It's not your fault** = Não é culpa sua.",
          correction: "The best reply is **“It's OK. It's not your fault.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Jake",
          say: "They gave us free food!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn25S5.mp3"),
          options: ["Oh no, I'm sorry.", "It's at gate ten.", "Really? That's great!"],
          correctAnswer: "Really? That's great!",
          hint: "Ele está animado com uma boa notícia.",
          explanation: "**That's great** combina com a boa notícia.",
          correction: "The best reply is **“Really? That's great!”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We're very sorry for the delay.",
          transcript: "We're very sorry for the **delay**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn25S6.mp3"),
          options: ["day", "delay", "relay"],
          correctAnswer: "delay",
          hint: "É o atraso.",
          explanation: "**Delay** = atraso.",
          correction: "You heard: “We're very sorry for the **delay**.”",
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

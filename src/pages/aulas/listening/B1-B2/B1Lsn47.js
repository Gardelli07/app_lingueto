import createLessonScreen from "../../LessonScreen";

// Neighbors & conflicts (B1-B2), aula 2 (Polite vs rude complaint). Set 10 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a vizinha faz a reclamação?",
          lines: [
            { who: "Iris", speaker: 0, text: "Hi! I hope this isn't a bad time. Could you maybe move your car a little? I can't get out." },
            { who: "Neighbor", speaker: 1, text: "Oh, of course!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn47S1.mp3"),
          options: ["Rudely.", "Politely.", "Sarcastically."],
          correctAnswer: "Politely.",
          hint: "Ouça I hope e could you maybe.",
          explanation: "Isso! Muito **educada**.",
          correction: "A resposta é **Politely.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o vizinho faz a reclamação?",
          lines: [
            { who: "Neighbor", speaker: 0, text: "Your dog barks all day. Do something about it." },
            { who: "Iris", speaker: 1, text: "Excuse me?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn47S2.mp3"),
          options: ["Rudely.", "Politely.", "Nervously."],
          correctAnswer: "Rudely.",
          hint: "Ele não usa please nem sorry.",
          explanation: "Isso! Bem **grosseiro**.",
          correction: "A resposta é **Rudely.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Iris quer dizer?",
          lines: [
            { who: "Neighbor", speaker: 0, text: "I'm sorry, was my drum practice too loud?" },
            { who: "Iris", speaker: 1, text: "Oh no, I love drums at six a.m." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn47S3.mp3"),
          options: ["She loves the drums.", "She's a drummer too.", "The drums bother her."],
          correctAnswer: "The drums bother her.",
          hint: "Six a.m. com ironia.",
          explanation: "Isso! A bateria **incomoda** muito.",
          correction: "A resposta é **The drums bother her.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Neighbor",
          say: "Your kids are always in my garden!",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn47S4.mp3"),
          options: [
            "Kids are kids.",
            "I'm sorry. I'll talk to them today.",
            "Your garden is nice.",
          ],
          correctAnswer: "I'm sorry. I'll talk to them today.",
          hint: "Ele está irritado com os filhos.",
          explanation: "Pedir desculpas e agir resolve.",
          correction: "The best reply is **“I'm sorry. I'll talk to them today.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Iris",
          say: "Would you mind keeping the gate closed? My cat gets out.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn47S5.mp3"),
          options: ["Not at all. Sorry about that.", "Yes, I mind cats.", "The gate is a cat."],
          correctAnswer: "Not at all. Sorry about that.",
          hint: "Would you mind = você se importaria?",
          explanation: "**Not at all** = de jeito nenhum (não me importo).",
          correction: "The best reply is **“Not at all. Sorry about that.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Would you mind turning it down?",
          transcript: "Would you **mind** turning it down?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn47S6.mp3"),
          options: ["mine", "mint", "mind"],
          correctAnswer: "mind",
          hint: "Would you mind = se importaria.",
          explanation: "**Would you mind...?** = você se importaria de...?",
          correction: "You heard: “Would you **mind** turning it down?”",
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

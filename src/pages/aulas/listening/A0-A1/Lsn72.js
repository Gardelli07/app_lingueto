import createLessonScreen from "../../LessonScreen";

// Problems & complaints (A0-A1), aula 1 (Lost luggage). Set 15 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o problema da Grace?",
          lines: [
            { who: "Grace", speaker: 0, text: "My suitcase didn't arrive." },
            { who: "Agent", speaker: 1, text: "I'm sorry. Can you describe it?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn72S1.mp3"),
          options: [
            "Her flight was canceled.",
            "Her suitcase didn't arrive.",
            "She lost her passport.",
          ],
          correctAnswer: "Her suitcase didn't arrive.",
          hint: "Ouça a primeira fala.",
          explanation: "Isso! A **mala não chegou**.",
          correction: "A resposta é **Her suitcase didn't arrive.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's a big red suitcase.",
          transcript: "It's a big **red** suitcase.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn72S2.mp3"),
          options: ["red", "read", "bed"],
          correctAnswer: "red",
          hint: "É uma cor.",
          explanation: "**Red** = vermelha.",
          correction: "You heard: “It's a big **red** suitcase.”",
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
          say: "Where are you staying?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn72S3.mp3"),
          options: ["I'm staying sad.", "It's red.", "At the Park Hotel."],
          correctAnswer: "At the Park Hotel.",
          hint: "Ele quer o endereço para entregar a mala.",
          explanation: "**At the Park Hotel** = no hotel.",
          correction: "The best reply is **“At the Park Hotel.”**",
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
            { who: "Agent", speaker: 0, text: "Please fill out this form for lost baggage." },
            { who: "Grace", speaker: 1, text: "OK. When will I get my bag?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn72S4.mp3"),
          options: ["At a bank.", "At the airport.", "At a school."],
          correctAnswer: "At the airport.",
          hint: "Lost baggage.",
          explanation: "Exato! No **aeroporto**, no balcão de bagagem extraviada.",
          correction: "A resposta é **At the airport.**",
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
          say: "We'll call you tomorrow.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn72S5.mp3"),
          options: ["We'll call you tomorrow.", "We'll call you today.", "We'll fall tomorrow."],
          correctAnswer: "We'll call you tomorrow.",
          hint: "Ouça o dia.",
          explanation: "**Tomorrow** = amanhã.",
          correction: "You heard: **“We'll call you tomorrow.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "When am I going to get my bag?",
          real: "When'm I gonna get my bag?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn72S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn72S6R.mp3"),
          options: [
            "When did I get my bag?",
            "Where am I going to get my bag?",
            "When am I going to get my bag?",
          ],
          correctAnswer: "When am I going to get my bag?",
          reductions: [["am I", "'m I"], ["going to", "gonna"]],
          hint: "As palavras se juntam.",
          explanation: "Muito bem!",
          correction: "You heard: **“When am I going to get my bag?”**",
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

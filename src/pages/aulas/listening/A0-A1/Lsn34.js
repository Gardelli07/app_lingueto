import createLessonScreen from "../../LessonScreen";

// Phone calls (A0-A1), aula 3 (Phone numbers and dates). Set 7 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "My number is three, one, oh, four, two, two.",
          transcript: "My number is three, one, **oh**, four, two, two.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn34S1.mp3"),
          options: ["oh", "owe", "no"],
          correctAnswer: "oh",
          hint: "Em telefone, zero muitas vezes é dito com o som de uma letra.",
          explanation: "Em números de telefone, **oh** = zero.",
          correction: "You heard: “My number is three, one, **oh**, four, two, two.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The meeting is on May fifth.",
          transcript: "The meeting is on May **fifth**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn34S2.mp3"),
          options: ["fifty", "first", "fifth"],
          correctAnswer: "fifth",
          hint: "É uma data.",
          explanation: "**May fifth** = 5 de maio.",
          correction: "You heard: “The meeting is on May **fifth**.”",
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
          say: "Call me on Thursday.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn34S3.mp3"),
          options: ["Call me on Tuesday.", "Call me on Thursday.", "Call me on Thirsty."],
          correctAnswer: "Call me on Thursday.",
          hint: "Thursday e Tuesday soam parecido.",
          explanation: "**Thursday** = quinta-feira.",
          correction: "You heard: **“Call me on Thursday.”**",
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
          say: "My birthday is March thirtieth.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn34S4.mp3"),
          options: [
            "My birthday is March thirtieth.",
            "My birthday is March thirteenth.",
            "My birthday is May thirtieth.",
          ],
          correctAnswer: "My birthday is March thirtieth.",
          hint: "Ouça o mês e o dia.",
          explanation: "**March thirtieth** = 30 de março.",
          correction: "You heard: **“My birthday is March thirtieth.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o número do Ben?",
          lines: [
            { who: "Lucy", speaker: 0, text: "What's your number, Ben?" },
            { who: "Ben", speaker: 1, text: "It's 555-0148." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn34S5.mp3"),
          options: ["555-0184.", "555-1048.", "555-0148."],
          correctAnswer: "555-0148.",
          hint: "Ouça a ordem dos últimos números.",
          explanation: "Isso! **Oh, one, four, eight**.",
          correction: "A resposta é **555-0148.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lucy",
          say: "What's the date today?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn34S6.mp3"),
          options: ["It's ten o'clock.", "It's June tenth.", "It's Lucy."],
          correctAnswer: "It's June tenth.",
          hint: "Ela pergunta a data.",
          explanation: "**June tenth** = 10 de junho.",
          correction: "The best reply is **“It's June tenth.”**",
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

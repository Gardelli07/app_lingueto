import createLessonScreen from "../../LessonScreen";

// Moving abroad (B1-B2), aula 1 (First week in a new country). Set 15 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Do que a Bruna sente mais falta?",
          lines: [
            { who: "Friend", speaker: 0, text: "How's Toronto treating you?" },
            { who: "Bruna", speaker: 1, text: "It's great, but I miss Brazilian food so much." },
            { who: "Friend", speaker: 0, text: "There's a Brazilian bakery downtown!" },
            { who: "Bruna", speaker: 1, text: "Seriously? Take me there!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn71S1.mp3"),
          options: ["Her family.", "Brazilian food.", "The beach."],
          correctAnswer: "Brazilian food.",
          hint: "Ouça I miss.",
          explanation: "Isso! **Brazilian food**.",
          correction: "A resposta é **Brazilian food.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Everything here is so expensive.",
          transcript: "Everything here is so **expensive**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn71S2.mp3"),
          options: ["expensive", "expansive", "extensive"],
          correctAnswer: "expensive",
          hint: "Quer dizer caro.",
          explanation: "**Expensive** = caro.",
          correction: "You heard: “Everything here is so **expensive**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Friend",
          say: "Have you made any friends yet?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn71S3.mp3"),
          options: [
            "Yes, I made a cake.",
            "Friends are yet.",
            "A few people from my English class.",
          ],
          correctAnswer: "A few people from my English class.",
          hint: "Ele pergunta se você já fez amigos.",
          explanation: "Responder com detalhes é natural.",
          correction: "The best reply is **“A few people from my English class.”**",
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
          question: "Onde a Bruna está?",
          lines: [
            { who: "Bruna", speaker: 0, text: "Hi, I'd like to get a transit card." },
            { who: "Clerk", speaker: 1, text: "Sure. Monthly or pay-as-you-go?" },
            { who: "Bruna", speaker: 0, text: "Monthly, please." },
            { who: "Clerk", speaker: 1, text: "That's a hundred and fifty-six." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn71S4.mp3"),
          options: ["At a bank.", "At a subway station.", "At a supermarket."],
          correctAnswer: "At a subway station.",
          hint: "Transit card.",
          explanation: "Exato! No **metrô**, comprando o passe.",
          correction: "A resposta é **At a subway station.**",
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
          say: "I'm still getting used to the cold.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn71S5.mp3"),
          options: [
            "I'm still getting used to the cold.",
            "I'm still getting used to the code.",
            "I'm not getting used to the cold.",
          ],
          correctAnswer: "I'm still getting used to the cold.",
          hint: "Get used to = acostumar-se.",
          explanation: "**Getting used to** = me acostumando.",
          correction: "You heard: **“I'm still getting used to the cold.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "When are you going to visit home?",
          real: "When're ya gonna visit home?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn71S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn71S6R.mp3"),
          options: [
            "When did you visit home?",
            "Where are you going to visit?",
            "When are you going to visit home?",
          ],
          correctAnswer: "When are you going to visit home?",
          reductions: [["are you", "'re ya"], ["going to", "gonna"]],
          hint: "As palavras se juntam.",
          explanation: "Muito bem!",
          correction: "You heard: **“When are you going to visit home?”**",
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

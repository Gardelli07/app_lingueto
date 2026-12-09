import createLessonScreen from "../../LessonScreen";

// Getting around (A0-A1), aula 4 (The taxi ride). Set 4 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Onde eles estão?",
          lines: [
            { who: "Driver", speaker: 0, text: "Where to?" },
            { who: "Carl", speaker: 1, text: "The Grand Hotel, please. I'm in a hurry." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn20S1.mp3"),
          options: ["In a hotel.", "On a train.", "In a taxi."],
          correctAnswer: "In a taxi.",
          hint: "O motorista pergunta para onde ir.",
          explanation: "Exato! **Where to?** é a pergunta clássica do taxista.",
          correction: "A resposta é **In a taxi.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Para onde o Carl vai?",
          lines: [
            { who: "Driver", speaker: 0, text: "Where to?" },
            { who: "Carl", speaker: 1, text: "The Grand Hotel, please. I'm in a hurry." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn20S2.mp3"),
          options: ["The Green Hotel.", "The Grand Hotel.", "The airport."],
          correctAnswer: "The Grand Hotel.",
          hint: "Ele diz o nome do lugar.",
          explanation: "Isso! **The Grand Hotel**.",
          correction: "A resposta é **The Grand Hotel.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Driver",
          say: "Here we are. That's eighteen dollars.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn20S3.mp3"),
          options: ["Here's twenty. Keep the change.", "I'm eighteen too.", "Where are we?"],
          correctAnswer: "Here's twenty. Keep the change.",
          hint: "Ele está cobrando a corrida.",
          explanation: "**Keep the change** = Fique com o troco.",
          correction: "The best reply is **“Here's twenty. Keep the change.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm in a hurry.",
          transcript: "I'm in a **hurry**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn20S4.mp3"),
          options: ["heavy", "hungry", "hurry"],
          correctAnswer: "hurry",
          hint: "Quer dizer que ele está com pressa.",
          explanation: "**In a hurry** = com pressa.",
          correction: "You heard: “I'm in a **hurry**.”",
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
          say: "Can you stop here, please?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn20S5.mp3"),
          options: [
            "Can you stop there, please?",
            "Can you stop here, please?",
            "Can you shop here, please?",
          ],
          correctAnswer: "Can you stop here, please?",
          hint: "Ele quer descer agora.",
          explanation: "**Stop here** = pare aqui.",
          correction: "You heard: **“Can you stop here, please?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "How long is it going to take?",
          real: "How long's it gonna take?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn20S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn20S6R.mp3"),
          options: [
            "How long is it going to take?",
            "How long does it take?",
            "How far is it going to be?",
          ],
          correctAnswer: "How long is it going to take?",
          reductions: [["is it", "'s it"], ["going to", "gonna"]],
          hint: "As palavras se juntam no meio.",
          explanation: "Muito bem!",
          correction: "You heard: **“How long is it going to take?”**",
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

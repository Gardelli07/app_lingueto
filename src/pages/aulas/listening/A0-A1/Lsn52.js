import createLessonScreen from "../../LessonScreen";

// Weekend plans (A0-A1), aula 1 (Planning the weekend). Set 11 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Megan quer fazer no sábado?",
          lines: [
            { who: "Megan", speaker: 0, text: "Let's go to the beach on Saturday!" },
            { who: "Leo", speaker: 1, text: "Good idea. I'll bring the umbrella." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn52S1.mp3"),
          options: ["Go to the beach.", "Go to the mall.", "Go to a party."],
          correctAnswer: "Go to the beach.",
          hint: "Let's go to...",
          explanation: "Isso! **Go to the beach**.",
          correction: "A resposta é **Go to the beach.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Are you free on Sunday?",
          transcript: "Are you **free** on Sunday?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn52S2.mp3"),
          options: ["three", "fresh", "free"],
          correctAnswer: "free",
          hint: "Quer dizer livre, sem compromisso.",
          explanation: "**Free** = livre.",
          correction: "You heard: “Are you **free** on Sunday?”",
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
          say: "Do you want to see a movie tonight?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn52S3.mp3"),
          options: ["I saw a movie.", "Sure! What time?", "It's tonight."],
          correctAnswer: "Sure! What time?",
          hint: "Ela faz um convite.",
          explanation: "**Sure! What time?** aceita o convite.",
          correction: "The best reply is **“Sure! What time?”**",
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
          question: "O que eles estão fazendo?",
          lines: [
            { who: "Megan", speaker: 0, text: "What about Saturday at ten?" },
            { who: "Leo", speaker: 1, text: "Saturday works for me. See you then!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn52S4.mp3"),
          options: ["Making plans.", "Watching a movie.", "Eating dinner."],
          correctAnswer: "Making plans.",
          hint: "Eles combinam dia e horário.",
          explanation: "Exato! Eles estão **combinando um programa**.",
          correction: "A resposta é **Making plans.**",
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
          say: "Let's meet at the mall.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn52S5.mp3"),
          options: [
            "Let's eat at the mall.",
            "Let's meet at the hall.",
            "Let's meet at the mall.",
          ],
          correctAnswer: "Let's meet at the mall.",
          hint: "Ouça o verbo e o lugar.",
          explanation: "**Let's meet at the mall** = Vamos nos encontrar no shopping.",
          correction: "You heard: **“Let's meet at the mall.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you going to do this weekend?",
          real: "Whatcha gonna do this weekend?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn52S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn52S6R.mp3"),
          options: [
            "What are you doing this weekend?",
            "What are you going to do this weekend?",
            "Where are you going this weekend?",
          ],
          correctAnswer: "What are you going to do this weekend?",
          reductions: [["what are you", "whatcha"], ["going to", "gonna"]],
          hint: "As palavras se juntam no começo.",
          explanation: "Ótimo! Velocidade real.",
          correction: "You heard: **“What are you going to do this weekend?”**",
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

import createLessonScreen from "../../LessonScreen";

// Free time & sports (A0-A1), aula 3 (Watching a game with friends). Set 14 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "O que eles estão fazendo?",
          lines: [
            { who: "Joe", speaker: 0, text: "Come on, kick it! Yes! Goal!" },
            { who: "Megan", speaker: 1, text: "What a game! We're winning!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn69S1.mp3"),
          options: ["Playing video games.", "Watching a soccer game.", "Cooking dinner."],
          correctAnswer: "Watching a soccer game.",
          hint: "Goal e kick it.",
          explanation: "Exato! Eles estão **vendo um jogo de futebol**.",
          correction: "A resposta é **Watching a soccer game.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quem fala que estão ganhando?",
          lines: [
            { who: "Joe", speaker: 0, text: "Come on, kick it! Yes! Goal!" },
            { who: "Megan", speaker: 1, text: "What a game! We're winning!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn69S2.mp3"),
          options: ["Megan.", "Joe.", "Both."],
          correctAnswer: "Megan.",
          hint: "Ouça a segunda fala.",
          explanation: "Isso! A **Megan** diz We're winning.",
          correction: "A resposta é **Megan.**",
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
          say: "Do you want some popcorn?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn69S3.mp3"),
          options: ["Yes, it's a goal.", "No, I'm winning.", "Yes, please!"],
          correctAnswer: "Yes, please!",
          hint: "Ela oferece pipoca.",
          explanation: "**Yes, please!** aceita.",
          correction: "The best reply is **“Yes, please!”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That was a great goal!",
          transcript: "That was a great **goal**!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn69S4.mp3"),
          options: ["gold", "goal", "goat"],
          correctAnswer: "goal",
          hint: "É o gol.",
          explanation: "**Goal** = gol.",
          correction: "You heard: “That was a great **goal**!”",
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
          say: "The referee is terrible!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn69S5.mp3"),
          options: [
            "The referee is terrible!",
            "The referee is terrific!",
            "The reference is terrible!",
          ],
          correctAnswer: "The referee is terrible!",
          hint: "Ele está reclamando do juiz.",
          explanation: "**Referee** = juiz, árbitro.",
          correction: "You heard: **“The referee is terrible!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Who do you think is going to win?",
          real: "Who d'ya think's gonna win?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn69S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn69S6R.mp3"),
          options: [
            "Who do you think is winning?",
            "Who did you think would win?",
            "Who do you think is going to win?",
          ],
          correctAnswer: "Who do you think is going to win?",
          reductions: [["do you", "d'ya"], ["is going to", "'s gonna"]],
          hint: "As palavras se juntam no meio.",
          explanation: "Muito bem!",
          correction: "You heard: **“Who do you think is going to win?”**",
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

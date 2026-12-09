import createLessonScreen from "../../LessonScreen";

// Getting around (A0-A1), aula 5 (Review of the set). Set 4 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Rosa vai para o trabalho?",
          lines: [
            { who: "Leo", speaker: 0, text: "How do you go to work, Rosa?" },
            { who: "Rosa", speaker: 1, text: "I take the subway. It's fast." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn21S1.mp3"),
          options: ["By bus.", "By subway.", "By bike."],
          correctAnswer: "By subway.",
          hint: "Subway é metrô.",
          explanation: "Isso! **I take the subway** = Vou de metrô.",
          correction: "A resposta é **By subway.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The museum is across the street.",
          transcript: "The museum is **across** the street.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn21S2.mp3"),
          options: ["across", "cross", "actress"],
          correctAnswer: "across",
          hint: "Quer dizer do outro lado.",
          explanation: "**Across the street** = do outro lado da rua.",
          correction: "You heard: “The museum is **across** the street.”",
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
          say: "Excuse me, is this seat taken?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn21S3.mp3"),
          options: ["Yes, I'm taking it home.", "It's a seat.", "No, go ahead."],
          correctAnswer: "No, go ahead.",
          hint: "Ela quer sentar.",
          explanation: "**No, go ahead** = Não, pode sentar.",
          correction: "The best reply is **“No, go ahead.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Where do you want to go?",
          real: "Where d'ya wanna go?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn21S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn21S4R.mp3"),
          options: ["Where do you go?", "Where do you want to go?", "Where did you want to go?"],
          correctAnswer: "Where do you want to go?",
          reductions: [["do you", "d'ya"], ["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“Where do you want to go?”**",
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
          say: "Walk two blocks.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn21S5.mp3"),
          options: ["Walk two blocks.", "Walk to the blocks.", "Walk two blacks."],
          correctAnswer: "Walk two blocks.",
          hint: "É uma distância na cidade.",
          explanation: "**Two blocks** = dois quarteirões.",
          correction: "You heard: **“Walk two blocks.”**",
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
            { who: "Amy", speaker: 0, text: "Oh no! I missed the bus." },
            { who: "Man", speaker: 1, text: "Don't worry. Another one comes in ten minutes." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn21S6.mp3"),
          options: ["Amy is driving.", "Amy is on the bus.", "Amy missed the bus."],
          correctAnswer: "Amy missed the bus.",
          hint: "Ela usa o verbo missed.",
          explanation: "Isso! Ela **perdeu o ônibus**.",
          correction: "A resposta é **Amy missed the bus.**",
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

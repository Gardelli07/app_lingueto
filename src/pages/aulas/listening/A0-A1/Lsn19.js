import createLessonScreen from "../../LessonScreen";

// Getting around (A0-A1), aula 3 (Ya gotta turn left). Set 4 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You have to turn left.",
          real: "Ya hafta turn left.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn19S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn19S1R.mp3"),
          options: [
            "You have to turn left.",
            "You have to turn right.",
            "You want to turn left.",
          ],
          correctAnswer: "You have to turn left.",
          reductions: [["you", "ya"], ["have to", "hafta"]],
          hint: "Have to vira hafta.",
          explanation: "**Hafta** = have to.",
          correction: "You heard: **“You have to turn left.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you know where the bank is?",
          real: "D'ya know where the bank is?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn19S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn19S2R.mp3"),
          options: [
            "Do you know where the park is?",
            "Do you know what the bank is?",
            "Do you know where the bank is?",
          ],
          correctAnswer: "Do you know where the bank is?",
          reductions: [["do you", "d'ya"]],
          hint: "Do you vira uma palavra.",
          explanation: "**D'ya know** = do you know.",
          correction: "You heard: **“Do you know where the bank is?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to take a taxi.",
          real: "I'm gonna take a taxi.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn19S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn19S3R.mp3"),
          options: [
            "I'm going to call a taxi.",
            "I'm going to take a taxi.",
            "I want to take a taxi.",
          ],
          correctAnswer: "I'm going to take a taxi.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "**Gonna** = going to.",
          correction: "You heard: **“I'm going to take a taxi.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Get off at the next stop.",
          transcript: "Get off at the next **stop**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn19S4.mp3"),
          options: ["stop", "shop", "top"],
          correctAnswer: "stop",
          hint: "É onde o ônibus para.",
          explanation: "**Bus stop** = ponto de ônibus.",
          correction: "You heard: “Get off at the next **stop**.”",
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
          say: "Is it far from here?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn19S5.mp3"),
          options: ["Is it far from there?", "Is it fun from here?", "Is it far from here?"],
          correctAnswer: "Is it far from here?",
          hint: "É uma pergunta sobre distância.",
          explanation: "**Far** = longe.",
          correction: "You heard: **“Is it far from here?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Amy",
          say: "Wanna walk or take the bus?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn19S6.mp3"),
          options: ["It's a bus.", "Let's walk. It's close.", "I walk yesterday."],
          correctAnswer: "Let's walk. It's close.",
          hint: "Ela pergunta como vocês vão.",
          explanation: "**Let's walk** = Vamos a pé.",
          correction: "The best reply is **“Let's walk. It's close.”**",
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

import createLessonScreen from "../../LessonScreen";

// Neighbors & conflicts (B1-B2), aula 3 (The building meeting). Set 10 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que é a reunião?",
          lines: [
            { who: "Manager", speaker: 0, text: "The main topic tonight is the new parking rules." },
            { who: "Iris", speaker: 1, text: "Will each apartment get one spot?" },
            { who: "Manager", speaker: 0, text: "Yes, and visitors will use the street." },
            { who: "Iris", speaker: 1, text: "That's fair." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn48S1.mp3"),
          options: ["New parking rules.", "A party.", "A new elevator."],
          correctAnswer: "New parking rules.",
          hint: "Ouça main topic.",
          explanation: "Isso! **New parking rules**.",
          correction: "A resposta é **New parking rules.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Onde os visitantes vão estacionar?",
          lines: [
            { who: "Manager", speaker: 0, text: "The main topic tonight is the new parking rules." },
            { who: "Iris", speaker: 1, text: "Will each apartment get one spot?" },
            { who: "Manager", speaker: 0, text: "Yes, and visitors will use the street." },
            { who: "Iris", speaker: 1, text: "That's fair." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn48S2.mp3"),
          options: ["In the garage.", "In a visitor's spot.", "On the street."],
          correctAnswer: "On the street.",
          hint: "Ouça visitors will use.",
          explanation: "Isso! **On the street**.",
          correction: "A resposta é **On the street.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Manager",
          say: "Does anyone have any objections?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn48S3.mp3"),
          options: [
            "Objections are good.",
            "Just one: what about people with two cars?",
            "Yes, I'm objecting tomorrow.",
          ],
          correctAnswer: "Just one: what about people with two cars?",
          hint: "Ele pergunta se alguém discorda.",
          explanation: "Fazer uma pergunta pertinente é a reação natural.",
          correction: "The best reply is **“Just one: what about people with two cars?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Each apartment gets one spot.",
          transcript: "Each apartment gets one **spot**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn48S4.mp3"),
          options: ["spot", "spot's", "sport"],
          correctAnswer: "spot",
          hint: "É a vaga.",
          explanation: "**Parking spot** = vaga.",
          correction: "You heard: “Each apartment gets one **spot**.”",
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
          say: "The new rules start next month.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn48S5.mp3"),
          options: [
            "The new rules start this month.",
            "The new roofs start next month.",
            "The new rules start next month.",
          ],
          correctAnswer: "The new rules start next month.",
          hint: "Ouça a última parte.",
          explanation: "**Next month** = mês que vem.",
          correction: "You heard: **“The new rules start next month.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are we going to do about the noise?",
          real: "Whadda we gonna do about the noise?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn48S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn48S6R.mp3"),
          options: [
            "What are we doing about the noise?",
            "What are we going to do about the noise?",
            "What are we going to do about the nose?",
          ],
          correctAnswer: "What are we going to do about the noise?",
          reductions: [["what are we", "whadda we"], ["going to", "gonna"]],
          hint: "As palavras do começo se juntam.",
          explanation: "Muito bem!",
          correction: "You heard: **“What are we going to do about the noise?”**",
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

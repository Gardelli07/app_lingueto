import createLessonScreen from "../../LessonScreen";

// Small talk (A0-A1), aula 3 (Cold/called, hot/hat). Set 12 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Can/can't: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "It's cold today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn59S1.mp3"),
          options: ["He called today.", "It's gold today.", "It's cold today."],
          correctAnswer: "It's cold today.",
          hint: "É sobre o tempo.",
          explanation: "**Cold** = frio.",
          correction: "You heard: **“It's cold today.”**",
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
          say: "She called me today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn59S2.mp3"),
          options: ["She's cold today.", "She called me today.", "She called him today."],
          correctAnswer: "She called me today.",
          hint: "É um verbo no passado.",
          explanation: "**Called** = ligou.",
          correction: "You heard: **“She called me today.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's so hot outside.",
          transcript: "It's so **hot** outside.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn59S3.mp3"),
          options: ["hot", "hat", "hut"],
          correctAnswer: "hot",
          hint: "É sobre a temperatura.",
          explanation: "**Hot** = quente.",
          correction: "You heard: “It's so **hot** outside.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I like your hat.",
          transcript: "I like your **hat**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn59S4.mp3"),
          options: ["hot", "had", "hat"],
          correctAnswer: "hat",
          hint: "É algo que você usa na cabeça.",
          explanation: "**Hat** = chapéu.",
          correction: "You heard: “I like your **hat**.”",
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
          say: "I can't stand the heat.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn59S5.mp3"),
          options: [
            "I can stand the heat.",
            "I can't stand the heat.",
            "I can't stand the hit.",
          ],
          correctAnswer: "I can't stand the heat.",
          hint: "Ouça can't e a última palavra.",
          explanation: "**Can't stand** = não aguento.",
          correction: "You heard: **“I can't stand the heat.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Linda diz?",
          lines: [
            { who: "Paul", speaker: 0, text: "Did you call me?" },
            { who: "Linda", speaker: 1, text: "No, I didn't call. I said it's cold!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn59S6.mp3"),
          options: ["She said it's cold.", "She called Paul.", "She's going to call."],
          correctAnswer: "She said it's cold.",
          hint: "Ouça called e cold.",
          explanation: "Isso! Ela disse **cold**, não called.",
          correction: "A resposta é **She said it's cold.**",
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

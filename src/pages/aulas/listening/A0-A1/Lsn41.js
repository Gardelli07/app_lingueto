import createLessonScreen from "../../LessonScreen";

// At work (A0-A1), aula 5 (Review of the set). Set 8 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando é a reunião?",
          lines: [
            { who: "Emma", speaker: 0, text: "When's the team meeting?" },
            { who: "Mr. Lee", speaker: 1, text: "Tomorrow at ten, in room B." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn41S1.mp3"),
          options: ["Today at ten.", "Tomorrow at two.", "Tomorrow at ten."],
          correctAnswer: "Tomorrow at ten.",
          hint: "Ouça o dia e o horário.",
          explanation: "Isso! **Tomorrow at ten**.",
          correction: "A resposta é **Tomorrow at ten.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can you send me the file?",
          transcript: "Can you send me the **file**?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn41S2.mp3"),
          options: ["five", "file", "fill"],
          correctAnswer: "file",
          hint: "É o arquivo.",
          explanation: "**File** = arquivo.",
          correction: "You heard: “Can you send me the **file**?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Emma",
          say: "Can you help me with this?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn41S3.mp3"),
          options: ["Sure. What do you need?", "I'm helping.", "It's Monday."],
          correctAnswer: "Sure. What do you need?",
          hint: "Ela pede ajuda.",
          explanation: "**Sure. What do you need?** = Claro, do que precisa?",
          correction: "The best reply is **“Sure. What do you need?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to work from home tomorrow.",
          real: "I'm gonna work from home tomorrow.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn41S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn41S4R.mp3"),
          options: [
            "I'm going to walk home tomorrow.",
            "I work from home tomorrow.",
            "I'm going to work from home tomorrow.",
          ],
          correctAnswer: "I'm going to work from home tomorrow.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm going to work from home tomorrow.”**",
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
          say: "The deadline is Monday.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn41S5.mp3"),
          options: [
            "The deadline is Sunday.",
            "The deadline is Monday.",
            "The headline is Monday.",
          ],
          correctAnswer: "The deadline is Monday.",
          hint: "Deadline é o prazo.",
          explanation: "**Deadline** = prazo.",
          correction: "You heard: **“The deadline is Monday.”**",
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
            { who: "Tom", speaker: 0, text: "My computer isn't working." },
            { who: "IT guy", speaker: 1, text: "Did you turn it off and on again?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn41S6.mp3"),
          options: [
            "Tom has a computer problem.",
            "Tom is buying a computer.",
            "Tom is on vacation.",
          ],
          correctAnswer: "Tom has a computer problem.",
          hint: "Ele fala do computador.",
          explanation: "Isso! O **computador não funciona**.",
          correction: "A resposta é **Tom has a computer problem.**",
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

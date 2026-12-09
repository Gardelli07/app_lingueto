import createLessonScreen from "../../LessonScreen";

// Getting around (A0-A1), aula 1 (Asking for directions). Set 4 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Onde fica a estação?",
          lines: [
            { who: "Amy", speaker: 0, text: "Excuse me, where is the train station?" },
            { who: "Man", speaker: 1, text: "Go straight and turn left at the bank." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn17S1.mp3"),
          options: [
            "Straight, then right at the bank.",
            "Left, then straight to the bank.",
            "Straight, then left at the bank.",
          ],
          correctAnswer: "Straight, then left at the bank.",
          hint: "Ouça a direção e o lugar.",
          explanation: "Isso! **Go straight and turn left at the bank**.",
          correction: "A resposta é **Straight, then left at the bank.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's next to the park.",
          transcript: "It's **next** to the park.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn17S2.mp3"),
          options: ["text", "next", "neck"],
          correctAnswer: "next",
          hint: "Next to = ao lado de.",
          explanation: "**Next to** = ao lado de.",
          correction: "You heard: “It's **next** to the park.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Man",
          say: "Are you lost?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn17S3.mp3"),
          options: ["Yes, I'm looking for the museum.", "Yes, I'm twenty.", "No, it's my car."],
          correctAnswer: "Yes, I'm looking for the museum.",
          hint: "Ele quer ajudar.",
          explanation: "**I'm looking for** = Estou procurando.",
          correction: "The best reply is **“Yes, I'm looking for the museum.”**",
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
          question: "Onde eles estão?",
          lines: [
            { who: "Amy", speaker: 0, text: "Is this bus going downtown?" },
            { who: "Driver", speaker: 1, text: "Yes, get in!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn17S4.mp3"),
          options: ["On a plane.", "In a taxi.", "On a bus."],
          correctAnswer: "On a bus.",
          hint: "Ouça a palavra bus e o motorista.",
          explanation: "Exato! Num **ônibus**.",
          correction: "A resposta é **On a bus.**",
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
          say: "Turn right at the corner.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn17S5.mp3"),
          options: [
            "Turn right at the court.",
            "Turn right at the corner.",
            "Turn left at the corner.",
          ],
          correctAnswer: "Turn right at the corner.",
          hint: "Ouça a direção: right ou left.",
          explanation: "**At the corner** = na esquina.",
          correction: "You heard: **“Turn right at the corner.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You've got to cross the street.",
          real: "You gotta cross the street.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn17S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn17S6R.mp3"),
          options: [
            "You've got to cross the street.",
            "You have to cross the bridge.",
            "You've got a cross street.",
          ],
          correctAnswer: "You've got to cross the street.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "**Gotta** = got to (precisa).",
          correction: "You heard: **“You've got to cross the street.”**",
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

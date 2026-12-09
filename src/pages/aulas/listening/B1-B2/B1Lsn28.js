import createLessonScreen from "../../LessonScreen";

// Cars & repairs (B1-B2), aula 3 (Gonna take a coupla days). Set 6 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "It's going to take a couple of days.",
          real: "It's gonna take a coupla days.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn28S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn28S1R.mp3"),
          options: [
            "It's going to take a couple of hours.",
            "It takes a couple of days.",
            "It's going to take a couple of days.",
          ],
          correctAnswer: "It's going to take a couple of days.",
          reductions: [["going to", "gonna"], ["couple of", "coupla"]],
          hint: "Couple of vira coupla.",
          explanation: "**Coupla** = couple of.",
          correction: "You heard: **“It's going to take a couple of days.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I don't know what's wrong with it.",
          real: "I dunno what's wrong with it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn28S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn28S2R.mp3"),
          options: [
            "I don't know what's on with it.",
            "I don't know what's wrong with it.",
            "I know what's wrong with it.",
          ],
          correctAnswer: "I don't know what's wrong with it.",
          reductions: [["don't know", "dunno"]],
          hint: "Don't know vira dunno.",
          explanation: "Muito bem!",
          correction: "You heard: **“I don't know what's wrong with it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You ought to check the tires.",
          real: "You oughta check the tires.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn28S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn28S3R.mp3"),
          options: [
            "You ought to check the tires.",
            "You have to check the tires.",
            "You ought to change the tires.",
          ],
          correctAnswer: "You ought to check the tires.",
          reductions: [["ought to", "oughta"]],
          hint: "Ought to vira oughta.",
          explanation: "**Oughta** = ought to (deveria).",
          correction: "You heard: **“You ought to check the tires.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The battery's kinda old.",
          transcript: "The battery's **kinda** old.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn28S4.mp3"),
          options: ["kind", "candy", "kinda"],
          correctAnswer: "kinda",
          hint: "Forma reduzida de kind of.",
          explanation: "**Kinda old** = meio velha.",
          correction: "You heard: “The battery's **kinda** old.”",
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
          say: "Lemme get you a ride.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn28S5.mp3"),
          options: ["Let me get you a ride.", "Lemme get you a ride.", "Lemme give you a ride."],
          correctAnswer: "Lemme get you a ride.",
          hint: "Ouça o verbo depois de lemme.",
          explanation: "**Get you a ride** = arrumar uma carona.",
          correction: "You heard: **“Lemme get you a ride.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mechanic",
          say: "Whaddaya wanna do?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn28S6.mp3"),
          options: ["Just fix the brakes for now.", "I wanna be a mechanic.", "I do it."],
          correctAnswer: "Just fix the brakes for now.",
          hint: "Whaddaya wanna = what do you want to.",
          explanation: "Escolher o que consertar responde direto.",
          correction: "The best reply is **“Just fix the brakes for now.”**",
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

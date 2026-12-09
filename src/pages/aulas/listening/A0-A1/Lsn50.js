import createLessonScreen from "../../LessonScreen";

// Health (A0-A1), aula 4 (I can't sleep / I can sleep). Set 10 do roteiro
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
          say: "I can't sleep at night.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn50S1.mp3"),
          options: [
            "I can sleep at night.",
            "I can't sleep all night.",
            "I can't sleep at night.",
          ],
          correctAnswer: "I can't sleep at night.",
          hint: "Ouça o can't com som forte.",
          explanation: "**I can't sleep** = não consigo dormir.",
          correction: "You heard: **“I can't sleep at night.”**",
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
          say: "You can eat now.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn50S2.mp3"),
          options: ["You can't eat now.", "You can eat now.", "You can eat nuts."],
          correctAnswer: "You can eat now.",
          hint: "O can fraco é permissão.",
          explanation: "**You can eat now** = você pode comer agora.",
          correction: "You heard: **“You can eat now.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can't move my arm.",
          transcript: "I can't move my **arm**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn50S3.mp3"),
          options: ["arm", "harm", "art"],
          correctAnswer: "arm",
          hint: "É uma parte do corpo.",
          explanation: "**Arm** = braço.",
          correction: "You heard: “I can't move my **arm**.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You can go home today.",
          transcript: "You can go **home** today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn50S4.mp3"),
          options: ["hold", "phone", "home"],
          correctAnswer: "home",
          hint: "É para onde o paciente vai.",
          explanation: "**Go home** = ir para casa.",
          correction: "You heard: “You can go **home** today.”",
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
          say: "She can't walk very well.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn50S5.mp3"),
          options: [
            "She can walk very well.",
            "She can't walk very well.",
            "She can't work very well.",
          ],
          correctAnswer: "She can't walk very well.",
          hint: "Ouça can't e o verbo.",
          explanation: "**Can't walk** = não consegue andar.",
          correction: "You heard: **“She can't walk very well.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Sam pode fazer?",
          lines: [
            { who: "Sam", speaker: 0, text: "Can I play soccer this weekend?" },
            { who: "Doctor", speaker: 1, text: "No, you can't. But you can swim." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn50S6.mp3"),
          options: [
            "Swim, but not play soccer.",
            "Play soccer, but not swim.",
            "Play soccer and swim.",
          ],
          correctAnswer: "Swim, but not play soccer.",
          hint: "Ouça can't e depois can.",
          explanation: "Isso! Futebol **não**, mas nadar **sim**.",
          correction: "A resposta é **Swim, but not play soccer.**",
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

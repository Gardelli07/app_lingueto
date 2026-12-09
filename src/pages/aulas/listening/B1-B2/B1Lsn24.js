import createLessonScreen from "../../LessonScreen";

// Pharmacy & doctor (B1-B2), aula 4 (You can / can't take it with food). Set 5 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Can/can't: 6 slides,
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
          say: "You can take it with food.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn24S1.mp3"),
          options: [
            "You can take it with food.",
            "You can't take it with food.",
            "You can take it with fruit.",
          ],
          correctAnswer: "You can take it with food.",
          hint: "O can fraco é permissão.",
          explanation: "**Can take it with food** = pode tomar com comida.",
          correction: "You heard: **“You can take it with food.”**",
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
          say: "You can't drink alcohol with this.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn24S2.mp3"),
          options: [
            "You can drink alcohol with this.",
            "You can't drink a lot with this.",
            "You can't drink alcohol with this.",
          ],
          correctAnswer: "You can't drink alcohol with this.",
          hint: "Ouça can't com som forte.",
          explanation: "**Can't drink alcohol** = não pode beber álcool.",
          correction: "You heard: **“You can't drink alcohol with this.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can't sleep because of the pain.",
          transcript: "I can't sleep because of the **pain**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn24S3.mp3"),
          options: ["pen", "pain", "pin"],
          correctAnswer: "pain",
          hint: "É a dor.",
          explanation: "**Pain** = dor.",
          correction: "You heard: “I can't sleep because of the **pain**.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You can shower normally.",
          transcript: "You can **shower** normally.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn24S4.mp3"),
          options: ["shower", "show", "shout"],
          correctAnswer: "shower",
          hint: "É o banho.",
          explanation: "**Shower** = tomar banho.",
          correction: "You heard: “You can **shower** normally.”",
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
          say: "He can't put weight on his leg.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn24S5.mp3"),
          options: [
            "He can put weight on his leg.",
            "He can't put weight on his lip.",
            "He can't put weight on his leg.",
          ],
          correctAnswer: "He can't put weight on his leg.",
          hint: "Ouça can't e a parte do corpo.",
          explanation: "**Put weight on** = apoiar o peso.",
          correction: "You heard: **“He can't put weight on his leg.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Ellen pode fazer depois da cirurgia?",
          lines: [
            { who: "Ellen", speaker: 0, text: "Can I drive after the surgery?" },
            { who: "Doctor", speaker: 1, text: "You can't drive for a week, but you can walk short distances." },
            { who: "Ellen", speaker: 0, text: "What about swimming?" },
            { who: "Doctor", speaker: 1, text: "Not until the stitches come out." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn24S6.mp3"),
          options: ["Drive.", "Walk short distances.", "Swim."],
          correctAnswer: "Walk short distances.",
          hint: "Ouça can't e depois can.",
          explanation: "Isso! Dirigir **não**, caminhar **sim**.",
          correction: "A resposta é **Walk short distances.**",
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

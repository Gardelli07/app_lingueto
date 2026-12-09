import createLessonScreen from "../../LessonScreen";

// Cars & repairs (B1-B2), aula 5 (Review of the set). Set 6 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que acendeu no painel?",
          lines: [
            { who: "Greg", speaker: 0, text: "The check engine light came on this morning." },
            { who: "Mechanic", speaker: 1, text: "Did the car feel different?" },
            { who: "Greg", speaker: 0, text: "It shook a little on the highway." },
            { who: "Mechanic", speaker: 1, text: "Let's run a diagnostic." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn30S1.mp3"),
          options: ["The check engine light.", "The oil light.", "The battery light."],
          correctAnswer: "The check engine light.",
          hint: "Ouça a primeira frase.",
          explanation: "Isso! **Check engine light**.",
          correction: "A resposta é **The check engine light.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I got a flat tire.",
          transcript: "I got a **flat** tire.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn30S2.mp3"),
          options: ["fat", "flag", "flat"],
          correctAnswer: "flat",
          hint: "É um pneu furado.",
          explanation: "**Flat tire** = pneu furado.",
          correction: "You heard: “I got a **flat** tire.”",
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
          say: "When was your last oil change?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn30S3.mp3"),
          options: ["It was oil.", "About six months ago, I think.", "I changed it now."],
          correctAnswer: "About six months ago, I think.",
          hint: "Ele pergunta quando foi.",
          explanation: "Responder com o tempo aproximado é natural.",
          correction: "The best reply is **“About six months ago, I think.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You should have brought it in sooner.",
          real: "You shoulda brought it in sooner.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn30S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn30S4R.mp3"),
          options: [
            "You should have brought it in sooner.",
            "You should bring it in sooner.",
            "You could have brought it in sooner.",
          ],
          correctAnswer: "You should have brought it in sooner.",
          reductions: [["should have", "shoulda"]],
          hint: "Should have vira shoulda.",
          explanation: "Muito bem!",
          correction: "You heard: **“You should have brought it in sooner.”**",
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
          say: "The warranty covers the parts.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn30S5.mp3"),
          options: [
            "The warranty doesn't cover the parts.",
            "The warranty covers the paint.",
            "The warranty covers the parts.",
          ],
          correctAnswer: "The warranty covers the parts.",
          hint: "Ouça covers ou doesn't cover.",
          explanation: "**Warranty** = garantia.",
          correction: "You heard: **“The warranty covers the parts.”**",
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
            { who: "Greg", speaker: 0, text: "It won't start. I think the battery's dead." },
            { who: "Neighbor", speaker: 1, text: "I have jumper cables. Let's try." },
            { who: "Greg", speaker: 0, text: "You're a lifesaver!" },
            { who: "Neighbor", speaker: 1, text: "No problem." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn30S6.mp3"),
          options: [
            "They're buying a battery.",
            "They're trying to start a car.",
            "They're washing a car.",
          ],
          correctAnswer: "They're trying to start a car.",
          hint: "Battery's dead e jumper cables.",
          explanation: "Isso! Estão tentando **dar partida no carro**.",
          correction: "A resposta é **They're trying to start a car.**",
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

import createLessonScreen from "../../LessonScreen";

// Health (A0-A1), aula 5 (Review of the set). Set 10 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Nina tem?",
          lines: [
            { who: "Doctor", speaker: 0, text: "What's wrong, Nina?" },
            { who: "Nina", speaker: 1, text: "I have a bad cold. I'm sneezing all day." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn51S1.mp3"),
          options: ["A broken leg.", "A bad cold.", "A headache."],
          correctAnswer: "A bad cold.",
          hint: "Ouça a frase depois de I have.",
          explanation: "Isso! **A bad cold** = um resfriado forte.",
          correction: "A resposta é **A bad cold.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Where's the pharmacy?",
          transcript: "Where's the **pharmacy**?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn51S2.mp3"),
          options: ["pharmacy", "farm", "party"],
          correctAnswer: "pharmacy",
          hint: "É onde se compra remédio.",
          explanation: "**Pharmacy** = farmácia.",
          correction: "You heard: “Where's the **pharmacy**?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Doctor",
          say: "Are you allergic to anything?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn51S3.mp3"),
          options: ["Yes, I'm fine.", "No, it's Monday.", "Yes, to cats."],
          correctAnswer: "Yes, to cats.",
          hint: "Ele pergunta sobre alergias.",
          explanation: "**Allergic to cats** = alergia a gatos.",
          correction: "The best reply is **“Yes, to cats.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to see a doctor.",
          real: "I gotta see a doctor.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn51S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn51S4R.mp3"),
          options: ["I've got a doctor.", "I've got to see a doctor.", "I want to be a doctor."],
          correctAnswer: "I've got to see a doctor.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "Muito bem!",
          correction: "You heard: **“I've got to see a doctor.”**",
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
          say: "I feel much better today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn51S5.mp3"),
          options: [
            "I feel much better today.",
            "I feel much worse today.",
            "I fell much better today.",
          ],
          correctAnswer: "I feel much better today.",
          hint: "É uma boa notícia.",
          explanation: "**Much better** = bem melhor.",
          correction: "You heard: **“I feel much better today.”**",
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
            { who: "Nina", speaker: 0, text: "Ow! I hurt my foot." },
            { who: "Sam", speaker: 1, text: "Sit down. I'll get some ice." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn51S6.mp3"),
          options: ["Nina is buying ice.", "Nina is dancing.", "Nina hurt her foot."],
          correctAnswer: "Nina hurt her foot.",
          hint: "Ow! mostra que ela se machucou.",
          explanation: "Isso! Ela **machucou o pé**.",
          correction: "A resposta é **Nina hurt her foot.**",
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

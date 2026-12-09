import createLessonScreen from "../../LessonScreen";

// Pharmacy & doctor (B1-B2), aula 5 (Review of the set). Set 5 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Desde quando a dor começou?",
          lines: [
            { who: "Doctor", speaker: 0, text: "When did the pain start?" },
            { who: "Ellen", speaker: 1, text: "Two days ago, after I went running." },
            { who: "Doctor", speaker: 0, text: "Does it hurt when you walk?" },
            { who: "Ellen", speaker: 1, text: "Only when I go downstairs." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn25S1.mp3"),
          options: ["Two weeks ago.", "This morning.", "Two days ago."],
          correctAnswer: "Two days ago.",
          hint: "Ouça a primeira resposta.",
          explanation: "Isso! **Two days ago**.",
          correction: "A resposta é **Two days ago.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm allergic to penicillin.",
          transcript: "I'm **allergic** to penicillin.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn25S2.mp3"),
          options: ["energetic", "allergic", "allergy"],
          correctAnswer: "allergic",
          hint: "É ter alergia.",
          explanation: "**Allergic to** = alérgico a.",
          correction: "You heard: “I'm **allergic** to penicillin.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Pharmacist",
          say: "Is this your first time taking this medicine?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn25S3.mp3"),
          options: [
            "Yes. Are there any side effects?",
            "Yes, it's the first time.",
            "No, it's my medicine.",
          ],
          correctAnswer: "Yes. Are there any side effects?",
          hint: "Ele pergunta se é a primeira vez.",
          explanation: "Perguntar sobre **side effects** é inteligente.",
          correction: "The best reply is **“Yes. Are there any side effects?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to get this prescription filled.",
          real: "I gotta get this prescription filled.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn25S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn25S4R.mp3"),
          options: [
            "I've got this prescription filled.",
            "I want to get this prescription filled.",
            "I've got to get this prescription filled.",
          ],
          correctAnswer: "I've got to get this prescription filled.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "**Get a prescription filled** = aviar uma receita.",
          correction: "You heard: **“I've got to get this prescription filled.”**",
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
          say: "The results came back normal.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn25S5.mp3"),
          options: [
            "The results came back late.",
            "The results came back normal.",
            "The results come back normal.",
          ],
          correctAnswer: "The results came back normal.",
          hint: "Ouça o tempo verbal e o final.",
          explanation: "**Came back normal** = deram normal.",
          correction: "You heard: **“The results came back normal.”**",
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
            { who: "Ellen", speaker: 0, text: "Sorry, I can't stop coughing." },
            { who: "Tom", speaker: 1, text: "Here, have some water." },
            { who: "Ellen", speaker: 0, text: "Thanks. I should see a doctor." },
            { who: "Tom", speaker: 1, text: "Definitely." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn25S6.mp3"),
          options: ["Ellen is coughing a lot.", "Ellen is laughing.", "Ellen is singing."],
          correctAnswer: "Ellen is coughing a lot.",
          hint: "Ouça a primeira fala.",
          explanation: "Isso! Ela **não para de tossir**.",
          correction: "A resposta é **Ellen is coughing a lot.**",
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

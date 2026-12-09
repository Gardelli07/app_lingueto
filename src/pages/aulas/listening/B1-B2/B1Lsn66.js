import createLessonScreen from "../../LessonScreen";

// Health & gym (B1-B2), aula 1 (Session with a personal trainer). Set 14 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o objetivo do Kevin?",
          lines: [
            { who: "Trainer", speaker: 0, text: "So what's your main goal?" },
            { who: "Kevin", speaker: 1, text: "I want to run a half marathon in the spring." },
            { who: "Trainer", speaker: 0, text: "Great. We'll work on endurance and your legs." },
            { who: "Kevin", speaker: 1, text: "Sounds good." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn66S1.mp3"),
          options: ["Run a half marathon.", "Lose weight fast.", "Lift heavier weights."],
          correctAnswer: "Run a half marathon.",
          hint: "Ouça I want to.",
          explanation: "Isso! **Run a half marathon** = correr uma meia maratona.",
          correction: "A resposta é **Run a half marathon.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Keep your back straight.",
          transcript: "Keep your back **straight**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn66S2.mp3"),
          options: ["street", "strait", "straight"],
          correctAnswer: "straight",
          hint: "Quer dizer reto.",
          explanation: "**Keep your back straight** = mantenha as costas retas.",
          correction: "You heard: “Keep your back **straight**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Trainer",
          say: "How are you feeling after that set?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn66S3.mp3"),
          options: ["I'm a set.", "My legs are on fire, but I'm good!", "Feeling is a verb."],
          correctAnswer: "My legs are on fire, but I'm good!",
          hint: "Ele pergunta como você está.",
          explanation: "Responder com bom humor é natural.",
          correction: "The best reply is **“My legs are on fire, but I'm good!”**",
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
            { who: "Trainer", speaker: 0, text: "Grab those dumbbells and let's do three sets of twelve." },
            { who: "Kevin", speaker: 1, text: "Twelve? I can barely do eight." },
            { who: "Trainer", speaker: 0, text: "You've got this!" },
            { who: "Kevin", speaker: 1, text: "OK..." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn66S4.mp3"),
          options: ["At a gym.", "At a park.", "At a hospital."],
          correctAnswer: "At a gym.",
          hint: "Dumbbells e sets.",
          explanation: "Exato! Na **academia**.",
          correction: "A resposta é **At a gym.**",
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
          say: "Don't forget to breathe.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn66S5.mp3"),
          options: [
            "Don't forget to breed.",
            "Don't forget to read.",
            "Don't forget to breathe.",
          ],
          correctAnswer: "Don't forget to breathe.",
          hint: "É uma instrução do treinador.",
          explanation: "**Breathe** = respirar.",
          correction: "You heard: **“Don't forget to breathe.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to be sore tomorrow.",
          real: "You're gonna be sore tomorrow.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn66S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn66S6R.mp3"),
          options: [
            "You're going to be sorry tomorrow.",
            "You're going to be sore tomorrow.",
            "You're sore tomorrow.",
          ],
          correctAnswer: "You're going to be sore tomorrow.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "**Sore** = dolorido.",
          correction: "You heard: **“You're going to be sore tomorrow.”**",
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

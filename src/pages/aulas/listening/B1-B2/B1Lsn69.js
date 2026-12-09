import createLessonScreen from "../../LessonScreen";

// Health & gym (B1-B2), aula 4 (The physiotherapist's advice). Set 14 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que eles estão falando?",
          lines: [
            { who: "Physio", speaker: 0, text: "Your knee needs rest. No running for two weeks." },
            { who: "Kevin", speaker: 1, text: "But my race is in a month!" },
            { who: "Physio", speaker: 0, text: "If you rest now, you'll be ready. Try swimming instead." },
            { who: "Kevin", speaker: 1, text: "OK, I'll try." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn69S1.mp3"),
          options: [
            "How to recover from a knee problem.",
            "Planning a holiday.",
            "Buying running shoes.",
          ],
          correctAnswer: "How to recover from a knee problem.",
          hint: "Knee e rest.",
          explanation: "Isso! **Recuperação do joelho**.",
          correction: "A resposta é **How to recover from a knee problem.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por quanto tempo o Kevin não pode correr?",
          lines: [
            { who: "Physio", speaker: 0, text: "Your knee needs rest. No running for two weeks." },
            { who: "Kevin", speaker: 1, text: "But my race is in a month!" },
            { who: "Physio", speaker: 0, text: "If you rest now, you'll be ready. Try swimming instead." },
            { who: "Kevin", speaker: 1, text: "OK, I'll try." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn69S2.mp3"),
          options: ["A month.", "Two days.", "Two weeks."],
          correctAnswer: "Two weeks.",
          hint: "Ouça No running for.",
          explanation: "Isso! **Two weeks**.",
          correction: "A resposta é **Two weeks.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a fisioterapeuta sugere?",
          lines: [
            { who: "Physio", speaker: 0, text: "Your knee needs rest. No running for two weeks." },
            { who: "Kevin", speaker: 1, text: "But my race is in a month!" },
            { who: "Physio", speaker: 0, text: "If you rest now, you'll be ready. Try swimming instead." },
            { who: "Kevin", speaker: 1, text: "OK, I'll try." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn69S3.mp3"),
          options: ["Cycling.", "Swimming.", "Yoga."],
          correctAnswer: "Swimming.",
          hint: "Ouça Try... instead.",
          explanation: "Isso! **Swimming**.",
          correction: "A resposta é **Swimming.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Physio",
          say: "Ice it for twenty minutes, three times a day.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn69S4.mp3"),
          options: ["Got it. Should I use a bandage too?", "Ice is cold.", "Twenty is a lot."],
          correctAnswer: "Got it. Should I use a bandage too?",
          hint: "Ela dá uma instrução.",
          explanation: "Confirmar e tirar uma dúvida é ótimo.",
          correction: "The best reply is **“Got it. Should I use a bandage too?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Try swimming instead.",
          transcript: "Try swimming **instead**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn69S5.mp3"),
          options: ["inside", "instant", "instead"],
          correctAnswer: "instead",
          hint: "Em vez disso.",
          explanation: "**Instead** = em vez disso.",
          correction: "You heard: “Try swimming **instead**.”",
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
          say: "Don't push yourself too hard.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn69S6.mp3"),
          options: [
            "Don't push yourself too far.",
            "Don't push yourself too hard.",
            "Don't rush yourself too hard.",
          ],
          correctAnswer: "Don't push yourself too hard.",
          hint: "Ouça o verbo e o final.",
          explanation: "**Don't push yourself** = não se force.",
          correction: "You heard: **“Don't push yourself too hard.”**",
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

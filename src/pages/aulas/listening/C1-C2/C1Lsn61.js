import createLessonScreen from "../../LessonScreen";

// Feedback & difficult conversations (C1-C2), aula 1 (The performance review). Set 13 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o principal ponto de melhoria do Theo?",
          lines: [
            { who: "Manager", speaker: 0, text: "Your client work is excellent. Where I'd like to see growth is in delegating." },
            { who: "Theo", speaker: 1, text: "You mean I try to do everything myself?" },
            { who: "Manager", speaker: 0, text: "Exactly. And it's burning you out." },
            { who: "Theo", speaker: 1, text: "That's fair." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn61S1.mp3"),
          options: ["Client work.", "Punctuality.", "Technical skills.", "Delegating more."],
          correctAnswer: "Delegating more.",
          hint: "Where I'd like to see growth...",
          explanation: "Isso! **Delegar mais**.",
          correction: "A resposta é **Delegating more.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's burning you out.",
          transcript: "It's **burning** you out.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn61S2.mp3"),
          options: ["turning", "burning", "burying"],
          correctAnswer: "burning",
          hint: "Burn out = esgotar.",
          explanation: "**Burning you out** = te esgotando.",
          correction: "You heard: “It's **burning** you out.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Manager",
          say: "How do you feel about this feedback?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn61S3.mp3"),
          options: [
            "Feedback is food.",
            "Honestly, it stings a bit, but I know it's true.",
            "I feel nothing.",
            "How do you?",
          ],
          correctAnswer: "Honestly, it stings a bit, but I know it's true.",
          hint: "Ela pede sua reação.",
          explanation: "Ser honesto e aceitar a crítica mostra maturidade.",
          correction: "The best reply is **“Honestly, it stings a bit, but I know it's true.”**",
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
          question: "Qual é o clima da avaliação?",
          lines: [
            { who: "Manager", speaker: 0, text: "Overall, this has been a strong year for you." },
            { who: "Theo", speaker: 1, text: "Thank you. That means a lot." },
            { who: "Manager", speaker: 0, text: "Let's set three goals for next year." },
            { who: "Theo", speaker: 1, text: "Sounds good." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn61S4.mp3"),
          options: ["Positive and constructive.", "Tense and hostile.", "Sad.", "Indifferent."],
          correctAnswer: "Positive and constructive.",
          hint: "Strong year e goals.",
          explanation: "Isso! **Positivo e construtivo**.",
          correction: "A resposta é **Positive and constructive.**",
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
          say: "You consistently exceed expectations.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn61S5.mp3"),
          options: [
            "You consistently meet expectations.",
            "You constantly exceed expectations.",
            "You consistently exceed expectations.",
            "You consistently exceeded expectations.",
          ],
          correctAnswer: "You consistently exceed expectations.",
          hint: "Exceed ou meet.",
          explanation: "**Exceed expectations** = superar as expectativas.",
          correction: "You heard: **“You consistently exceed expectations.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'd like you to take on more responsibility.",
          real: "I'd like ya ta take on more responsibility.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn61S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn61S6R.mp3"),
          options: [
            "I'd like you to take on less responsibility.",
            "I'd like to take on more responsibility.",
            "I'd like you to take on more responsibility.",
            "I'd like you to take more responsibilities.",
          ],
          correctAnswer: "I'd like you to take on more responsibility.",
          reductions: [["you", "ya"], ["to take", "ta take"]],
          hint: "Ya ta.",
          explanation: "**Take on** = assumir.",
          correction: "You heard: **“I'd like you to take on more responsibility.”**",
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

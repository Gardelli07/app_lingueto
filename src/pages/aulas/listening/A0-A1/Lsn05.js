import createLessonScreen from "../../LessonScreen";

// Meeting people (A0-A1), aula 4 (Meeting the neighbor). Set 1 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Onde eles estão?",
          lines: [
            { who: "Paul", speaker: 0, text: "Hi! I live in apartment 4B. Are you new here?" },
            { who: "Sarah", speaker: 1, text: "Yes, I'm in 4C. I moved in today." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn05S1.mp3"),
          options: ["In a hotel.", "In a school.", "In an apartment building."],
          correctAnswer: "In an apartment building.",
          hint: "Eles falam de apartamentos e de mudança.",
          explanation: "Exato! Apartamentos 4B e 4C: eles são **vizinhos** num prédio.",
          correction: "A resposta é **In an apartment building.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Em que apartamento a Sarah mora?",
          lines: [
            { who: "Paul", speaker: 0, text: "Hi! I live in apartment 4B. Are you new here?" },
            { who: "Sarah", speaker: 1, text: "Yes, I'm in 4C. I moved in today." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn05S2.mp3"),
          options: ["4B.", "4C.", "4D."],
          correctAnswer: "4C.",
          hint: "Ela responde depois de Yes.",
          explanation: "Isso! O Paul mora no **4B**, e a Sarah no **4C**.",
          correction: "A resposta é **4C.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Sarah",
          say: "Nice to meet you! I'm Sarah.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn05S3.mp3"),
          options: [
            "Nice to meet you too. I'm Paul.",
            "I'm fine, thank you.",
            "See you yesterday.",
          ],
          correctAnswer: "Nice to meet you too. I'm Paul.",
          hint: "Ela se apresenta. Responda do mesmo jeito.",
          explanation: "**Nice to meet you too** é a resposta educada.",
          correction: "The best reply is **“Nice to meet you too. I'm Paul.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Welcome to the building!",
          transcript: "Welcome to the **building**!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn05S4.mp3"),
          options: ["bedroom", "bill", "building"],
          correctAnswer: "building",
          hint: "É onde ficam os apartamentos.",
          explanation: "**Building** = prédio.",
          correction: "You heard: “Welcome to the **building**!”",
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
          say: "I moved in today.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn05S5.mp3"),
          options: ["I moved in Tuesday.", "I moved in today.", "I move in today."],
          correctAnswer: "I moved in today.",
          hint: "Ouça a última palavra com atenção.",
          explanation: "**I moved in today** = Eu me mudei hoje.",
          correction: "You heard: **“I moved in today.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to come in?",
          real: "D'you wanna come in?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn05S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn05S6R.mp3"),
          options: [
            "Do you want to come in?",
            "Do you want to come here?",
            "Do you want some tea?",
          ],
          correctAnswer: "Do you want to come in?",
          reductions: [["do you", "d'you"], ["want to", "wanna"]],
          hint: "Na fala rápida, want to vira wanna.",
          explanation: "Você entendeu na velocidade real!",
          correction: "You heard: **“Do you want to come in?”**",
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

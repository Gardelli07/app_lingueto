import createLessonScreen from "../../LessonScreen";

// Café & restaurant (A0-A1), aula 1 (Ordering at the café). Set 2 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o cliente pede?",
          lines: [
            { who: "Waitress", speaker: 0, text: "Hi! What can I get you?" },
            { who: "Ben", speaker: 1, text: "A small coffee and a muffin, please." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn07S1.mp3"),
          options: [
            "A small coffee and a muffin.",
            "A big coffee and a muffin.",
            "A small tea and a muffin.",
          ],
          correctAnswer: "A small coffee and a muffin.",
          hint: "Ouça o tamanho e a bebida.",
          explanation: "Isso! **A small coffee and a muffin**.",
          correction: "A resposta é **A small coffee and a muffin.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Do you want milk in your coffee?",
          transcript: "Do you want **milk** in your coffee?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn07S2.mp3"),
          options: ["mint", "mug", "milk"],
          correctAnswer: "milk",
          hint: "É branco e vai no café.",
          explanation: "**Milk** = leite.",
          correction: "You heard: “Do you want **milk** in your coffee?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waitress",
          say: "For here or to go?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn07S3.mp3"),
          options: ["Yes, it's hot.", "To go, please.", "Two dollars."],
          correctAnswer: "To go, please.",
          hint: "Ela quer saber se você come aqui ou leva.",
          explanation: "**To go** = para viagem. **For here** = para comer aqui.",
          correction: "The best reply is **“To go, please.”**",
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
            { who: "Waitress", speaker: 0, text: "Your latte is ready!" },
            { who: "Ben", speaker: 1, text: "Thanks! Can I have a napkin?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn07S4.mp3"),
          options: ["At a café.", "At a bank.", "At a gym."],
          correctAnswer: "At a café.",
          hint: "Latte e guardanapo dão a pista.",
          explanation: "Exato! Latte e napkin: uma **cafeteria**.",
          correction: "A resposta é **At a café.**",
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
          say: "Can I have the check, please?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn07S5.mp3"),
          options: [
            "Can I have a cheek, please?",
            "Can I have the chicken, please?",
            "Can I have the check, please?",
          ],
          correctAnswer: "Can I have the check, please?",
          hint: "Check aqui é a conta.",
          explanation: "**The check** = a conta.",
          correction: "You heard: **“Can I have the check, please?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What do you want to drink?",
          real: "Whaddaya wanna drink?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn07S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn07S6R.mp3"),
          options: [
            "What do you drink?",
            "What do you want to drink?",
            "When do you want to drink?",
          ],
          correctAnswer: "What do you want to drink?",
          reductions: [["what do you", "whaddaya"], ["want to", "wanna"]],
          hint: "As palavras do começo se juntam.",
          explanation: "Ótimo! Você entendeu na velocidade real.",
          correction: "You heard: **“What do you want to drink?”**",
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

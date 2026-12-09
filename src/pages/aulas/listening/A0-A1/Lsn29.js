import createLessonScreen from "../../LessonScreen";

// Hotel (A0-A1), aula 3 (The shower can't… / the AC can…). Set 6 do roteiro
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
          say: "The shower can't get hot.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn29S1.mp3"),
          options: [
            "The shower can get hot.",
            "The shower can't get hit.",
            "The shower can't get hot.",
          ],
          correctAnswer: "The shower can't get hot.",
          hint: "O can't tem um som mais forte.",
          explanation: "**Can't get hot** = não esquenta.",
          correction: "You heard: **“The shower can't get hot.”**",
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
          say: "You can use the pool until ten.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn29S2.mp3"),
          options: [
            "You can't use the pool until ten.",
            "You can use the pool until ten.",
            "You can use the pool at ten.",
          ],
          correctAnswer: "You can use the pool until ten.",
          hint: "O can fraco quer dizer permissão.",
          explanation: "**You can use** = você pode usar.",
          correction: "You heard: **“You can use the pool until ten.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can't open the window.",
          transcript: "I **can't** open the window.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn29S3.mp3"),
          options: ["can't", "can", "cat"],
          correctAnswer: "can't",
          hint: "Ele não consegue abrir.",
          explanation: "**Can't** = não consegue.",
          correction: "You heard: “I **can't** open the window.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We can bring you a fan.",
          transcript: "We can bring you a **fan**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn29S4.mp3"),
          options: ["fun", "phone", "fan"],
          correctAnswer: "fan",
          hint: "É um aparelho que faz vento.",
          explanation: "**Fan** = ventilador.",
          correction: "You heard: “We can bring you a **fan**.”",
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
          say: "The AC can be loud.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn29S5.mp3"),
          options: ["The AC can't be loud.", "The AC can be loud.", "The AC can be low."],
          correctAnswer: "The AC can be loud.",
          hint: "Ouça o final: loud ou low.",
          explanation: "**Loud** = barulhento.",
          correction: "You heard: **“The AC can be loud.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O hóspede pode fazer o check-out tarde?",
          lines: [
            { who: "Mark", speaker: 0, text: "Can I check out at two?" },
            { who: "Receptionist", speaker: 1, text: "Sorry, you can't. But you can leave your bags here." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn29S6.mp3"),
          options: [
            "No, but he can leave his bags.",
            "Yes, at two.",
            "No, and he can't leave his bags.",
          ],
          correctAnswer: "No, but he can leave his bags.",
          hint: "Ouça can't e depois can.",
          explanation: "Isso! **Can't** sair às duas, mas **can** deixar as malas.",
          correction: "A resposta é **No, but he can leave his bags.**",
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

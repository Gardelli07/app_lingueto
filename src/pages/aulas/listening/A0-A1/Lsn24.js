import createLessonScreen from "../../LessonScreen";

// Airport (A0-A1), aula 3 (Airport announcements). Set 5 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Que tipo de áudio é este?",
          lines: [
            { who: "Voice", speaker: 0, text: "Attention, please. Flight five-oh-two to Chicago is now boarding at gate six." },
            { who: "Mia", speaker: 1, text: "That's our flight! Let's go." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn24S1.mp3"),
          options: ["A phone call.", "An airport announcement.", "A TV show."],
          correctAnswer: "An airport announcement.",
          hint: "Attention, please é o começo de um aviso.",
          explanation: "Exato! Um **aviso do aeroporto**.",
          correction: "A resposta é **An airport announcement.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Para onde vai o voo?",
          lines: [
            { who: "Voice", speaker: 0, text: "Attention, please. Flight five-oh-two to Chicago is now boarding at gate six." },
            { who: "Mia", speaker: 1, text: "That's our flight! Let's go." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn24S2.mp3"),
          options: ["Chicago.", "Boston.", "Chile."],
          correctAnswer: "Chicago.",
          hint: "Ouça a palavra depois de to.",
          explanation: "Isso! **To Chicago** = para Chicago.",
          correction: "A resposta é **Chicago.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Flight five-oh-two is now boarding at gate six.",
          transcript: "Flight five-oh-two is now **boarding** at gate six.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn24S3.mp3"),
          options: ["boring", "bowling", "boarding"],
          correctAnswer: "boarding",
          hint: "É quando os passageiros entram no avião.",
          explanation: "**Boarding** = embarcando.",
          correction: "You heard: “Flight five-oh-two is now **boarding** at gate six.”",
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
          say: "Your flight is delayed.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn24S4.mp3"),
          options: [
            "Your flight is delighted.",
            "Your flight is delayed.",
            "Your flight is played.",
          ],
          correctAnswer: "Your flight is delayed.",
          hint: "É uma notícia ruim.",
          explanation: "**Delayed** = atrasado.",
          correction: "You heard: **“Your flight is delayed.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mia",
          say: "Our flight is canceled!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn24S5.mp3"),
          options: [
            "Oh no! Let's talk to the agent.",
            "Great! It's on time.",
            "I'm at gate six.",
          ],
          correctAnswer: "Oh no! Let's talk to the agent.",
          hint: "Cancelado é um problema.",
          explanation: "Falar com o atendente é a reação certa.",
          correction: "The best reply is **“Oh no! Let's talk to the agent.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We have to go to gate six.",
          real: "We hafta go to gate six.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn24S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn24S6R.mp3"),
          options: [
            "We have to go to gate sixty.",
            "We want to go to gate six.",
            "We have to go to gate six.",
          ],
          correctAnswer: "We have to go to gate six.",
          reductions: [["have to", "hafta"]],
          hint: "Have to vira hafta.",
          explanation: "**Hafta** = have to.",
          correction: "You heard: **“We have to go to gate six.”**",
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

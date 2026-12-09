import createLessonScreen from "../../LessonScreen";

// Meeting people (A0-A1), aula 2 (Age, phone number, spelling your name). Set 1 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm thirteen years old.",
          transcript: "I'm **thirteen** years old.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn03S1.mp3"),
          options: ["thirty", "thirteen", "three"],
          correctAnswer: "thirteen",
          hint: "É uma idade de adolescente.",
          explanation: "**Thirteen** = treze. Thirty = trinta.",
          correction: "You heard: “I'm **thirteen** years old.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "My number is five, five, five, two, nine, one, eight.",
          transcript: "My number is five, five, five, two, **nine**, one, eight.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn03S2.mp3"),
          options: ["nine", "five", "night"],
          correctAnswer: "nine",
          hint: "É o número entre two e one.",
          explanation: "**Nine** = nove.",
          correction: "You heard: “My number is five, five, five, two, **nine**, one, eight.”",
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
          say: "My name is Kate, K-A-T-E.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn03S3.mp3"),
          options: [
            "My name is Cate, C-A-T-E.",
            "My name is Kat, K-A-T.",
            "My name is Kate, K-A-T-E.",
          ],
          correctAnswer: "My name is Kate, K-A-T-E.",
          hint: "Ouça as letras soletradas com atenção.",
          explanation: "Ela soletrou **K-A-T-E**.",
          correction: "You heard: **“My name is Kate, K-A-T-E.”**",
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
          say: "I'm fifty years old.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn03S4.mp3"),
          options: ["I'm fifteen years old.", "I'm fifty years old.", "I'm sixty years old."],
          correctAnswer: "I'm fifty years old.",
          hint: "Fifty e fifteen são diferentes no final da palavra.",
          explanation: "**Fifty** = cinquenta. Fifteen = quinze.",
          correction: "You heard: **“I'm fifty years old.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantos anos a Mia tem?",
          lines: [
            { who: "Leo", speaker: 0, text: "How old are you, Mia?" },
            { who: "Mia", speaker: 1, text: "I'm nineteen. And you?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn03S5.mp3"),
          options: ["Nineteen.", "Ninety.", "Nine."],
          correctAnswer: "Nineteen.",
          hint: "Ela responde logo depois da pergunta How old.",
          explanation: "Isso! **Nineteen** = dezenove.",
          correction: "A resposta é **Nineteen.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Leo",
          say: "What's your phone number?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn03S6.mp3"),
          options: ["It's on Monday.", "It's my phone.", "It's 555-2918."],
          correctAnswer: "It's 555-2918.",
          hint: "Ele quer um número.",
          explanation: "Para phone number, a resposta é o número.",
          correction: "The best reply is **“It's 555-2918.”**",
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

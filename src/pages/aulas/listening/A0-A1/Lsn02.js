import createLessonScreen from "../../LessonScreen";

// Meeting people (A0-A1), aula 1 (First day at English class). Set 1 do
// roteiro do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6
// slides, uma pergunta por slide. Audios LsnNNS<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o nome da professora?",
          lines: [
            { who: "Teacher", speaker: 0, text: "Good morning, everyone! I'm Ms. Brown, your teacher." },
            { who: "Tom", speaker: 1, text: "Good morning, Ms. Brown!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn02S1.mp3"),
          options: ["Ms. Green.", "Ms. Brady.", "Ms. Brown."],
          correctAnswer: "Ms. Brown.",
          hint: "Ela diz o nome logo depois de Good morning.",
          explanation: "Isso! A professora se apresenta: **I'm Ms. Brown**.",
          correction: "A resposta é **Ms. Brown.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "My name is Leo, and I'm from Brazil.",
          transcript: "My name is Leo, and I'm **from** Brazil.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn02S2.mp3"),
          options: ["for", "from", "fun"],
          correctAnswer: "from",
          hint: "É a palavra que vem antes do país.",
          explanation: "**From** = de (origem). I'm from Brazil = Eu sou do Brasil.",
          correction: "You heard: “My name is Leo, and I'm **from** Brazil.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Ana",
          say: "Hi! Is this seat free?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn02S3.mp3"),
          options: ["Yes, sure. Sit down!", "I'm twenty years old.", "It's a big school."],
          correctAnswer: "Yes, sure. Sit down!",
          hint: "Ela quer saber se pode sentar na cadeira.",
          explanation: "**Yes, sure** é um jeito simpático de dizer que pode.",
          correction: "The best reply is **“Yes, sure. Sit down!”**",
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
            { who: "Teacher", speaker: 0, text: "Please open your books on page ten." },
            { who: "Tom", speaker: 1, text: "Sorry, which page?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn02S4.mp3"),
          options: ["In a bookstore.", "In a library.", "In a classroom."],
          correctAnswer: "In a classroom.",
          hint: "Professora, livros e página: pense em uma aula.",
          explanation: "Exato! Livros, página e professora: uma **sala de aula**.",
          correction: "A resposta é **In a classroom.**",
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
          say: "Nice to meet you, Leo.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn02S5.mp3"),
          options: ["Nice to see you, Leo.", "Nice to meet you, Leo.", "Nice to meet you, Lee."],
          correctAnswer: "Nice to meet you, Leo.",
          hint: "Preste atenção no verbo do meio e no nome.",
          explanation: "**Nice to meet you** = Prazer em te conhecer.",
          correction: "You heard: **“Nice to meet you, Leo.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What do you want to do after class?",
          real: "Whaddaya wanna do after class?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn02S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn02S6R.mp3"),
          options: [
            "What do you want to do after class?",
            "What do you do after class?",
            "Where do you want to go after class?",
          ],
          correctAnswer: "What do you want to do after class?",
          reductions: [
            ["what do you", "whaddaya"],
            ["want to", "wanna"],
          ],
          hint: "Na fala rápida, as palavras se juntam.",
          explanation: "Você entendeu inglês na velocidade real!",
          correction: "You heard: **“What do you want to do after class?”**",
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

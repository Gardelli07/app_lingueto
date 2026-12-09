import createLessonScreen from "../../LessonScreen";

// Job interview (B1-B2), aula 2 (The recruiter calls back). Set 1 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a notícia da recrutadora?",
          lines: [
            { who: "Megan", speaker: 0, text: "Hi Laura, it's Megan from TalentPro. Do you have a minute?" },
            { who: "Laura", speaker: 1, text: "Sure, go ahead." },
            { who: "Megan", speaker: 0, text: "Great news. They'd like you to come in for a second interview." },
            { who: "Laura", speaker: 1, text: "Oh, that's fantastic!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn02S1.mp3"),
          options: [
            "Laura got the job.",
            "Laura has a second interview.",
            "Laura didn't get the job.",
          ],
          correctAnswer: "Laura has a second interview.",
          hint: "Ouça o que eles would like.",
          explanation: "Isso! Ela foi chamada para uma **segunda entrevista**.",
          correction: "A resposta é **Laura has a second interview.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Megan",
          say: "Would Thursday morning work for you?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn02S2.mp3"),
          options: [
            "Thursday works, but could we make it after ten?",
            "Yes, I worked on Thursday.",
            "I'm free last Thursday.",
          ],
          correctAnswer: "Thursday works, but could we make it after ten?",
          hint: "Ela propõe um horário. Uma resposta pode aceitar e ajustar.",
          explanation: "Aceitar e sugerir um ajuste é natural e educado.",
          correction: "The best reply is **“Thursday works, but could we make it after ten?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The salary range is between sixty and seventy thousand.",
          transcript: "The salary **range** is between sixty and seventy thousand.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn02S3.mp3"),
          options: ["rage", "rain", "range"],
          correctAnswer: "range",
          hint: "É a faixa salarial.",
          explanation: "**Salary range** = faixa salarial.",
          correction: "You heard: “The salary **range** is between sixty and seventy thousand.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Com quem será a segunda entrevista?",
          lines: [
            { who: "Megan", speaker: 0, text: "This time you'll meet the head of marketing, Mr. Chen." },
            { who: "Laura", speaker: 1, text: "OK. Should I prepare anything?" },
            { who: "Megan", speaker: 0, text: "Yes, a short presentation about a campaign you led." },
            { who: "Laura", speaker: 1, text: "No problem." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn02S4.mp3"),
          options: ["The CEO.", "The head of marketing.", "The recruiter."],
          correctAnswer: "The head of marketing.",
          hint: "Ouça o cargo antes do nome.",
          explanation: "Isso! **The head of marketing** = o chefe de marketing.",
          correction: "A resposta é **The head of marketing.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Megan",
          say: "Any questions before we hang up?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn02S5.mp3"),
          options: [
            "Just one: is there a dress code?",
            "Yes, I hung up.",
            "No, I'm not ready for questions.",
          ],
          correctAnswer: "Just one: is there a dress code?",
          hint: "Ela pergunta se você tem dúvidas.",
          explanation: "Fazer uma pergunta prática mostra interesse.",
          correction: "The best reply is **“Just one: is there a dress code?”**",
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
          say: "I'll email you the details.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn02S6.mp3"),
          options: [
            "I'll email you the detail.",
            "I'll mail you the details.",
            "I'll email you the details.",
          ],
          correctAnswer: "I'll email you the details.",
          hint: "Ouça o verbo e o final.",
          explanation: "**Email you the details** = mando os detalhes por e-mail.",
          correction: "You heard: **“I'll email you the details.”**",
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

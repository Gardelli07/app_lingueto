import createLessonScreen from "../../LessonScreen";

// Job interview (B1-B2), aula 5 (Review of the set). Set 1 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando a Laura pode começar?",
          lines: [
            { who: "Mr. Grant", speaker: 0, text: "We'd like to offer you the position." },
            { who: "Laura", speaker: 1, text: "That's wonderful, thank you!" },
            { who: "Mr. Grant", speaker: 0, text: "When could you start?" },
            { who: "Laura", speaker: 1, text: "I need to give two weeks' notice, so the first of next month." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn05S1.mp3"),
          options: ["Tomorrow.", "The first of next month.", "In two months."],
          correctAnswer: "The first of next month.",
          hint: "Ela precisa avisar com duas semanas de antecedência.",
          explanation: "Isso! **The first of next month**.",
          correction: "A resposta é **The first of next month.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please bring a copy of your résumé.",
          transcript: "Please bring a **copy** of your résumé.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn05S2.mp3"),
          options: ["copy", "coffee", "cop"],
          correctAnswer: "copy",
          hint: "É uma cópia.",
          explanation: "**A copy of your résumé** = uma cópia do seu currículo.",
          correction: "You heard: “Please bring a **copy** of your résumé.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mr. Grant",
          say: "Is the salary acceptable?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn05S3.mp3"),
          options: [
            "Yes, salary is a word.",
            "I accepted it yesterday.",
            "It's a little lower than I expected. Is there any flexibility?",
          ],
          correctAnswer: "It's a little lower than I expected. Is there any flexibility?",
          hint: "Você pode negociar com educação.",
          explanation: "**Is there any flexibility?** abre a negociação com educação.",
          correction: "The best reply is **“It's a little lower than I expected. Is there any flexibility?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to talk about benefits?",
          real: "D'ya wanna talk about benefits?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn05S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn05S4R.mp3"),
          options: [
            "Do you want to talk about the bonus?",
            "Do you want to talk about benefits?",
            "Did you talk about benefits?",
          ],
          correctAnswer: "Do you want to talk about benefits?",
          reductions: [["do you", "d'ya"], ["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“Do you want to talk about benefits?”**",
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
          say: "I'm looking forward to hearing from you.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn05S5.mp3"),
          options: [
            "I'm looking forward to hearing from you.",
            "I'm looking forward to hearing about you.",
            "I'm looking forward to seeing you.",
          ],
          correctAnswer: "I'm looking forward to hearing from you.",
          hint: "É uma frase clássica de e-mail e de despedida.",
          explanation: "**Looking forward to hearing from you** = aguardo seu retorno.",
          correction: "You heard: **“I'm looking forward to hearing from you.”**",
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
          question: "O que está acontecendo?",
          lines: [
            { who: "Laura", speaker: 0, text: "Mom, I got it! I got the job!" },
            { who: "Mom", speaker: 1, text: "Oh honey, I'm so proud of you!" },
            { who: "Laura", speaker: 0, text: "I start next month." },
            { who: "Mom", speaker: 1, text: "Let's celebrate tonight!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn05S6.mp3"),
          options: [
            "Laura lost her job.",
            "Laura is interviewing her mom.",
            "Laura is telling her mom about her new job.",
          ],
          correctAnswer: "Laura is telling her mom about her new job.",
          hint: "I got the job!",
          explanation: "Isso! Ela conta à mãe que **conseguiu o emprego**.",
          correction: "A resposta é **Laura is telling her mom about her new job.**",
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

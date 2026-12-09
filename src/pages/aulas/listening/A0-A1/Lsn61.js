import createLessonScreen from "../../LessonScreen";

// Small talk (A0-A1), aula 5 (Review of the set). Set 12 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Paul faz no fim de semana?",
          lines: [
            { who: "Linda", speaker: 0, text: "Any plans for the weekend?" },
            { who: "Paul", speaker: 1, text: "Just relaxing at home." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn61S1.mp3"),
          options: ["He's relaxing at home.", "He's traveling.", "He's working."],
          correctAnswer: "He's relaxing at home.",
          hint: "Just relaxing...",
          explanation: "Isso! **Just relaxing at home** = só descansando em casa.",
          correction: "A resposta é **He's relaxing at home.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Long time no see!",
          transcript: "Long time no **see**!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn61S2.mp3"),
          options: ["sea", "she", "see"],
          correctAnswer: "see",
          hint: "É o que se diz ao rever alguém.",
          explanation: "**Long time no see!** = Quanto tempo!",
          correction: "You heard: “Long time no **see**!”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Linda",
          say: "How's your family?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn61S3.mp3"),
          options: ["It's a family.", "They're fine, thanks.", "I'm from Brazil."],
          correctAnswer: "They're fine, thanks.",
          hint: "Ela pergunta pela sua família.",
          explanation: "**They're fine, thanks** é a resposta padrão.",
          correction: "The best reply is **“They're fine, thanks.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you up to?",
          real: "Whatcha up to?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn61S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn61S4R.mp3"),
          options: ["What are you up to?", "What are you up for?", "Where are you up to?"],
          correctAnswer: "What are you up to?",
          reductions: [["what are you", "whatcha"]],
          hint: "What are you vira whatcha.",
          explanation: "**Whatcha up to?** = O que você anda fazendo?",
          correction: "You heard: **“What are you up to?”**",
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
          say: "Nice weather, isn't it?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn61S5.mp3"),
          options: [
            "Nice weather, is it?",
            "Nice sweater, isn't it?",
            "Nice weather, isn't it?",
          ],
          correctAnswer: "Nice weather, isn't it?",
          hint: "É o assunto mais comum do small talk.",
          explanation: "**Nice weather** = tempo bom.",
          correction: "You heard: **“Nice weather, isn't it?”**",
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
            { who: "Paul", speaker: 0, text: "Oh, hi Linda! I didn't see you there." },
            { who: "Linda", speaker: 1, text: "Hi Paul! What a surprise!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn61S6.mp3"),
          options: ["They have a meeting.", "They meet by surprise.", "They're angry."],
          correctAnswer: "They meet by surprise.",
          hint: "What a surprise!",
          explanation: "Isso! Eles se **encontraram por acaso**.",
          correction: "A resposta é **They meet by surprise.**",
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

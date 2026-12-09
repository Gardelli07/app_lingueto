import createLessonScreen from "../../LessonScreen";

// Parties (A0-A1), aula 5 (Final review of the A0-A1 course). Set 16 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Leo faz?",
          lines: [
            { who: "Mia", speaker: 0, text: "What do you do, Leo?" },
            { who: "Leo", speaker: 1, text: "I'm a nurse. I work at a hospital." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn81S1.mp3"),
          options: ["He's a teacher.", "He's a nurse.", "He's a doctor."],
          correctAnswer: "He's a nurse.",
          hint: "Ouça depois de I'm a.",
          explanation: "Isso! **Nurse** = enfermeiro.",
          correction: "A resposta é **He's a nurse.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm thirsty. Can I have some water?",
          transcript: "I'm **thirsty**. Can I have some water?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn81S2.mp3"),
          options: ["thirsty", "thirty", "Thursday"],
          correctAnswer: "thirsty",
          hint: "É quando você quer beber algo.",
          explanation: "**Thirsty** = com sede.",
          correction: "You heard: “I'm **thirsty**. Can I have some water?”",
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
          say: "It was nice to meet you!",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn81S3.mp3"),
          options: ["Nice to meet you!", "I'm Leo.", "You too! See you soon."],
          correctAnswer: "You too! See you soon.",
          hint: "Ela se despede.",
          explanation: "**You too! See you soon** é a despedida natural.",
          correction: "The best reply is **“You too! See you soon.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you going to do next year?",
          real: "Whatcha gonna do next year?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn81S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn81S4R.mp3"),
          options: [
            "What are you doing next year?",
            "What are you going to do next year?",
            "What did you do last year?",
          ],
          correctAnswer: "What are you going to do next year?",
          reductions: [["what are you", "whatcha"], ["going to", "gonna"]],
          hint: "Whatcha gonna = what are you going to.",
          explanation: "Parabéns! Você terminou o A0-A1.",
          correction: "You heard: **“What are you going to do next year?”**",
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
          say: "I want to travel the world.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn81S5.mp3"),
          options: [
            "I want to travel the world.",
            "I want to travel to work.",
            "I want to travel the road.",
          ],
          correctAnswer: "I want to travel the world.",
          hint: "Ouça a última palavra.",
          explanation: "**Travel the world** = viajar o mundo.",
          correction: "You heard: **“I want to travel the world.”**",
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
            { who: "Mia", speaker: 0, text: "Congratulations! You finished the course!" },
            { who: "Leo", speaker: 1, text: "Thank you! I can't believe it!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn81S6.mp3"),
          options: ["Leo is starting a course.", "Leo failed a test.", "Leo finished a course."],
          correctAnswer: "Leo finished a course.",
          hint: "Congratulations e finished.",
          explanation: "Isso! Ele **terminou o curso**. E você também!",
          correction: "A resposta é **Leo finished a course.**",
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

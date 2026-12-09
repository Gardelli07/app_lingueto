import createLessonScreen from "../../LessonScreen";

// Meeting people (A0-A1), aula 5 (Review of the set). Set 1 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "De onde é a Nina?",
          lines: [
            { who: "Leo", speaker: 0, text: "Where are you from, Nina?" },
            { who: "Nina", speaker: 1, text: "I'm from Mexico. I live here in Miami now." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn06S1.mp3"),
          options: ["Miami.", "Mexico.", "Brazil."],
          correctAnswer: "Mexico.",
          hint: "From indica a origem; live indica onde mora agora.",
          explanation: "Isso! Ela é do **México** e mora em Miami.",
          correction: "A resposta é **Mexico.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "How do you spell your name?",
          transcript: "How do you **spell** your name?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn06S2.mp3"),
          options: ["spell", "sell", "spill"],
          correctAnswer: "spell",
          hint: "É o verbo para dizer as letras de uma palavra.",
          explanation: "**Spell** = soletrar.",
          correction: "You heard: “How do you **spell** your name?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Teacher",
          say: "How are you today?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn06S3.mp3"),
          options: ["I'm twenty.", "I'm from Brazil.", "I'm good, thanks!"],
          correctAnswer: "I'm good, thanks!",
          hint: "É uma pergunta sobre como você está.",
          explanation: "**I'm good, thanks** responde How are you.",
          correction: "The best reply is **“I'm good, thanks!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Where are you going to live?",
          real: "Where ya gonna live?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn06S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn06S4R.mp3"),
          options: [
            "Where do you live?",
            "Where are you going to live?",
            "Where are you going to leave?",
          ],
          correctAnswer: "Where are you going to live?",
          reductions: [["are you", "ya"], ["going to", "gonna"]],
          hint: "Going to vira gonna na fala rápida.",
          explanation: "Muito bem! Velocidade real.",
          correction: "You heard: **“Where are you going to live?”**",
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
          say: "She's my new classmate.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn06S5.mp3"),
          options: ["She's my new classmate.", "She's my new class.", "She's my best mate."],
          correctAnswer: "She's my new classmate.",
          hint: "A última palavra é uma palavra composta.",
          explanation: "**Classmate** = colega de classe.",
          correction: "You heard: **“She's my new classmate.”**",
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
            { who: "Tom", speaker: 0, text: "Hi, I'm Tom. It's my first day here." },
            { who: "Ana", speaker: 1, text: "Welcome, Tom! I'm Ana. Let me show you the school." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn06S6.mp3"),
          options: [
            "Tom is leaving the school.",
            "Ana is a new teacher.",
            "Ana is welcoming a new student.",
          ],
          correctAnswer: "Ana is welcoming a new student.",
          hint: "Tom diz que é o primeiro dia dele.",
          explanation: "Isso! É o **primeiro dia** do Tom, e a Ana dá as boas-vindas.",
          correction: "A resposta é **Ana is welcoming a new student.**",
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

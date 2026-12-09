import createLessonScreen from "../../LessonScreen";

// Courses & school (B1-B2), aula 5 (Review of the set). Set 11 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o Victor faltou?",
          lines: [
            { who: "Teacher", speaker: 0, text: "You weren't here on Tuesday." },
            { who: "Victor", speaker: 1, text: "I had a family emergency. Sorry." },
            { who: "Teacher", speaker: 0, text: "I hope everything's OK. You can get the notes from a classmate." },
            { who: "Victor", speaker: 1, text: "Thanks." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn55S1.mp3"),
          options: ["He was sick.", "He forgot.", "A family emergency."],
          correctAnswer: "A family emergency.",
          hint: "Ouça a resposta dele.",
          explanation: "Isso! **A family emergency**.",
          correction: "A resposta é **A family emergency.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The deadline was extended.",
          transcript: "The deadline was **extended**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn55S2.mp3"),
          options: ["expanded", "extended", "attended"],
          correctAnswer: "extended",
          hint: "Quer dizer prorrogado.",
          explanation: "**Extended** = prorrogado.",
          correction: "You heard: “The deadline was **extended**.”",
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
          say: "Can you stay after class for a minute?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn55S3.mp3"),
          options: ["Sure. Is everything OK?", "I stayed after.", "A minute is short."],
          correctAnswer: "Sure. Is everything OK?",
          hint: "A professora quer falar com você.",
          explanation: "Aceitar e perguntar é natural.",
          correction: "The best reply is **“Sure. Is everything OK?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to study for the final.",
          real: "I gotta study for the final.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn55S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn55S4R.mp3"),
          options: [
            "I've got to study for the fight.",
            "I want to study for the final.",
            "I've got to study for the final.",
          ],
          correctAnswer: "I've got to study for the final.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "Muito bem!",
          correction: "You heard: **“I've got to study for the final.”**",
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
          say: "The class was canceled today.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn55S5.mp3"),
          options: [
            "The class was cancelled yesterday.",
            "The class was canceled today.",
            "The glass was canceled today.",
          ],
          correctAnswer: "The class was canceled today.",
          hint: "Ouça a última palavra.",
          explanation: "**Canceled today** = cancelada hoje.",
          correction: "You heard: **“The class was canceled today.”**",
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
            { who: "Victor", speaker: 0, text: "I passed! I got an A!" },
            { who: "Mom", speaker: 1, text: "I knew you could do it!" },
            { who: "Victor", speaker: 0, text: "All those late nights paid off." },
            { who: "Mom", speaker: 1, text: "Let's celebrate!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn55S6.mp3"),
          options: [
            "Victor passed his course.",
            "Victor failed his course.",
            "Victor is starting a course.",
          ],
          correctAnswer: "Victor passed his course.",
          hint: "I passed!",
          explanation: "Isso! Ele **passou com A**.",
          correction: "A resposta é **Victor passed his course.**",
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

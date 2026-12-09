import createLessonScreen from "../../LessonScreen";

// Job interview (B1-B2), aula 4 (Questions about experience). Set 1 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que eles estão falando?",
          lines: [
            { who: "Interviewer", speaker: 0, text: "Can you give me an example of a difficult project?" },
            { who: "Laura", speaker: 1, text: "Sure. Last year we had to launch a product in only six weeks." },
            { who: "Interviewer", speaker: 0, text: "How did you manage that?" },
            { who: "Laura", speaker: 1, text: "I split the team into two groups and we worked in parallel." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn04S1.mp3"),
          options: [
            "Laura's salary expectations.",
            "Laura's vacation plans.",
            "Laura's past work experience.",
          ],
          correctAnswer: "Laura's past work experience.",
          hint: "Ele pede um exemplo de projeto.",
          explanation: "Isso! Eles falam da **experiência** dela.",
          correction: "A resposta é **Laura's past work experience.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quanto tempo eles tinham para lançar o produto?",
          lines: [
            { who: "Interviewer", speaker: 0, text: "Can you give me an example of a difficult project?" },
            { who: "Laura", speaker: 1, text: "Sure. Last year we had to launch a product in only six weeks." },
            { who: "Interviewer", speaker: 0, text: "How did you manage that?" },
            { who: "Laura", speaker: 1, text: "I split the team into two groups and we worked in parallel." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn04S2.mp3"),
          options: ["Six months.", "Six weeks.", "Sixteen weeks."],
          correctAnswer: "Six weeks.",
          hint: "Ouça o número e a unidade de tempo.",
          explanation: "Isso! **Only six weeks**.",
          correction: "A resposta é **Six weeks.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Interviewer",
          say: "Where do you see yourself in five years?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn04S3.mp3"),
          options: [
            "Leading a team, ideally here.",
            "In five years I saw a team.",
            "I'm here for five years.",
          ],
          correctAnswer: "Leading a team, ideally here.",
          hint: "Ele pergunta sobre seus planos futuros.",
          explanation: "Falar de crescimento na própria empresa é uma ótima resposta.",
          correction: "The best reply is **“Leading a team, ideally here.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I split the team into two groups.",
          transcript: "I **split** the team into two groups.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn04S4.mp3"),
          options: ["spit", "slip", "split"],
          correctAnswer: "split",
          hint: "Quer dizer dividir.",
          explanation: "**Split** = dividir.",
          correction: "You heard: “I **split** the team into two groups.”",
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
          say: "I was in charge of the budget.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn04S5.mp3"),
          options: [
            "I was in charge of the badge.",
            "I was in charge of the budget.",
            "I was in charge of the project.",
          ],
          correctAnswer: "I was in charge of the budget.",
          hint: "Ouça a última palavra.",
          explanation: "**In charge of the budget** = responsável pelo orçamento.",
          correction: "You heard: **“I was in charge of the budget.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I would have done it differently.",
          real: "I woulda done it differently.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn04S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn04S6R.mp3"),
          options: [
            "I would have done it differently.",
            "I would do it differently.",
            "I could have done it differently.",
          ],
          correctAnswer: "I would have done it differently.",
          reductions: [["would have", "woulda"]],
          hint: "Would have vira woulda.",
          explanation: "**Woulda** = would have.",
          correction: "You heard: **“I would have done it differently.”**",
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

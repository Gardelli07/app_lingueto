import createLessonScreen from "../../LessonScreen";

// News & radio (C1-C2), aula 2 (Statistics in the news). Set 4 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Unemployment fell to three point nine percent.",
          transcript: "Unemployment fell to **three** point nine percent.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn17S1.mp3"),
          options: ["three", "tree", "thirty"],
          correctAnswer: "three",
          hint: "É parte de um decimal.",
          explanation: "**Three point nine percent** = 3,9%.",
          correction: "You heard: “Unemployment fell to **three** point nine percent.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Inflation rose by half a percentage point.",
          transcript: "Inflation rose by **half** a percentage point.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn17S2.mp3"),
          options: ["half", "have", "laugh"],
          correctAnswer: "half",
          hint: "Half = metade.",
          explanation: "**Half a percentage point** = meio ponto percentual.",
          correction: "You heard: “Inflation rose by **half** a percentage point.”",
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
          say: "Home prices jumped eleven percent last year.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn17S3.mp3"),
          options: [
            "Home prices jumped eleven percent last year.",
            "Home prices jumped seven percent last year.",
            "Home prices dropped eleven percent last year.",
            "Home prices jumped eleven percent this year.",
          ],
          correctAnswer: "Home prices jumped eleven percent last year.",
          hint: "Ouça o número, a direção e o período.",
          explanation: "**Jumped** = saltaram.",
          correction: "You heard: **“Home prices jumped eleven percent last year.”**",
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
          say: "Nearly one in five adults reported the problem.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn17S4.mp3"),
          options: [
            "Nearly one in five adults reported the problem.",
            "Nearly one in nine adults reported the problem.",
            "Nearly one in five adults repeated the problem.",
            "Merely one in five adults reported the problem.",
          ],
          correctAnswer: "Nearly one in five adults reported the problem.",
          hint: "Ouça a proporção.",
          explanation: "**One in five** = um em cada cinco.",
          correction: "You heard: **“Nearly one in five adults reported the problem.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantas pessoas participaram do protesto?",
          lines: [
            { who: "Reporter", speaker: 0, text: "Police estimate fifteen thousand people marched today." },
            { who: "Anchor", speaker: 1, text: "Organizers gave a different number?" },
            { who: "Reporter", speaker: 0, text: "They claim closer to fifty thousand." },
            { who: "Anchor", speaker: 1, text: "Quite a gap." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn17S5.mp3"),
          options: [
            "Police: 50,000; organizers: 15,000.",
            "Everyone agrees on 15,000.",
            "Everyone agrees on 50,000.",
            "Police: 15,000; organizers: 50,000.",
          ],
          correctAnswer: "Police: 15,000; organizers: 50,000.",
          hint: "Duas fontes, dois números.",
          explanation: "Isso! **15 mil pela polícia, 50 mil pelos organizadores**.",
          correction: "A resposta é **Police: 15,000; organizers: 50,000.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Anchor",
          say: "Is that a significant change?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn17S6.mp3"),
          options: [
            "Change is money.",
            "Significant is a word.",
            "Very. It's the biggest drop in a decade.",
            "I changed it.",
          ],
          correctAnswer: "Very. It's the biggest drop in a decade.",
          hint: "Ela pede contexto.",
          explanation: "Contextualizar com um marco temporal é ideal.",
          correction: "The best reply is **“Very. It's the biggest drop in a decade.”**",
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

import createLessonScreen from "../../LessonScreen";

// Business meetings (C1-C2), aula 1 (The quarterly meeting). Set 2 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a principal preocupação do CFO?",
          lines: [
            { who: "CEO", speaker: 0, text: "Revenue is up eight percent. Good news overall." },
            { who: "CFO", speaker: 1, text: "True, but our margins are shrinking. Costs went up faster than sales." },
            { who: "CEO", speaker: 0, text: "So we're growing, but less profitably." },
            { who: "CFO", speaker: 1, text: "Exactly. We need to look at supplier contracts." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn06S1.mp3"),
          options: [
            "Falling revenue.",
            "Losing customers.",
            "A lawsuit.",
            "Shrinking profit margins.",
          ],
          correctAnswer: "Shrinking profit margins.",
          hint: "Ouça but our margins.",
          explanation: "Isso! **Margens encolhendo**.",
          correction: "A resposta é **Shrinking profit margins.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's circle back to that later.",
          transcript: "Let's **circle** back to that later.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn06S2.mp3"),
          options: ["circus", "circle", "cycle"],
          correctAnswer: "circle",
          hint: "Circle back = retomar.",
          explanation: "**Circle back** = voltar ao assunto.",
          correction: "You heard: “Let's **circle** back to that later.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "CEO",
          say: "Any objections before we move on?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn06S3.mp3"),
          options: [
            "One concern: the timeline seems aggressive.",
            "I object to moving.",
            "Before is earlier.",
            "No objections were made.",
          ],
          correctAnswer: "One concern: the timeline seems aggressive.",
          hint: "É a hora de levantar uma preocupação.",
          explanation: "Levantar uma preocupação específica é profissional.",
          correction: "The best reply is **“One concern: the timeline seems aggressive.”**",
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
          question: "Qual é o objetivo desta parte da reunião?",
          lines: [
            { who: "CEO", speaker: 0, text: "Let's go through the action items." },
            { who: "CFO", speaker: 1, text: "I'll renegotiate the supplier contracts by end of month." },
            { who: "CEO", speaker: 0, text: "And marketing will cut the Q3 budget by ten percent." },
            { who: "CFO", speaker: 1, text: "Noted." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn06S4.mp3"),
          options: [
            "Brainstorming new products.",
            "Assigning concrete next steps.",
            "Celebrating results.",
            "Hiring new staff.",
          ],
          correctAnswer: "Assigning concrete next steps.",
          hint: "Action items.",
          explanation: "Isso! Definir **próximos passos**.",
          correction: "A resposta é **Assigning concrete next steps.**",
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
          say: "We're not out of the woods yet.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn06S5.mp3"),
          options: [
            "We're not out of the wood yet.",
            "We're not out of the words yet.",
            "We're not out of the woods yet.",
            "We're now out of the woods yet.",
          ],
          correctAnswer: "We're not out of the woods yet.",
          hint: "Expressão: ainda não saímos do perigo.",
          explanation: "**Not out of the woods** = ainda não está resolvido.",
          correction: "You heard: **“We're not out of the woods yet.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We've got to tighten our belts.",
          real: "We gotta tighten our belts.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn06S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn06S6R.mp3"),
          options: [
            "We've got to tighten our bolts.",
            "We've got to tighten our belts.",
            "We have to fasten our belts.",
            "We've got tight belts.",
          ],
          correctAnswer: "We've got to tighten our belts.",
          reductions: [["we've got to", "we gotta"]],
          hint: "Got to vira gotta.",
          explanation: "**Tighten our belts** = apertar os cintos (cortar gastos).",
          correction: "You heard: **“We've got to tighten our belts.”**",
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

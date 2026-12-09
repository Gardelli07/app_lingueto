import createLessonScreen from "../../LessonScreen";

// News & radio (C1-C2), aula 1 (The news bulletin). Set 4 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Qual é a notícia principal?",
          lines: [
            { who: "Anchor", speaker: 0, text: "Good evening. City council voted tonight to ban cars from the downtown core starting next spring." },
            { who: "Reporter", speaker: 1, text: "Business owners are divided. Some fear losing customers, others expect more foot traffic." },
            { who: "Anchor", speaker: 0, text: "And the timeline?" },
            { who: "Reporter", speaker: 1, text: "A pilot begins in April." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn16S1.mp3"),
          options: [
            "A new subway line.",
            "A business tax.",
            "A ban on cars downtown.",
            "A local election.",
          ],
          correctAnswer: "A ban on cars downtown.",
          hint: "Ouça a abertura.",
          explanation: "Isso! **Proibição de carros no centro**.",
          correction: "A resposta é **A ban on cars downtown.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como os comerciantes reagiram?",
          lines: [
            { who: "Anchor", speaker: 0, text: "Good evening. City council voted tonight to ban cars from the downtown core starting next spring." },
            { who: "Reporter", speaker: 1, text: "Business owners are divided. Some fear losing customers, others expect more foot traffic." },
            { who: "Anchor", speaker: 0, text: "And the timeline?" },
            { who: "Reporter", speaker: 1, text: "A pilot begins in April." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn16S2.mp3"),
          options: [
            "They all support it.",
            "They all oppose it.",
            "They weren't asked.",
            "They're divided.",
          ],
          correctAnswer: "They're divided.",
          hint: "Ouça Business owners are...",
          explanation: "Isso! **Divididos**.",
          correction: "A resposta é **They're divided.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando começa o projeto-piloto?",
          lines: [
            { who: "Anchor", speaker: 0, text: "Good evening. City council voted tonight to ban cars from the downtown core starting next spring." },
            { who: "Reporter", speaker: 1, text: "Business owners are divided. Some fear losing customers, others expect more foot traffic." },
            { who: "Anchor", speaker: 0, text: "And the timeline?" },
            { who: "Reporter", speaker: 1, text: "A pilot begins in April." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn16S3.mp3"),
          options: ["Next winter.", "Tonight.", "In April.", "In August."],
          correctAnswer: "In April.",
          hint: "Ouça A pilot begins.",
          explanation: "Isso! **In April**.",
          correction: "A resposta é **In April.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Reporter",
          say: "Back to you in the studio.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn16S4.mp3"),
          options: [
            "I'm in the studio.",
            "Thanks, Mark. Turning now to the weather.",
            "Back is behind.",
            "You too.",
          ],
          correctAnswer: "Thanks, Mark. Turning now to the weather.",
          hint: "É a transição do repórter para o âncora.",
          explanation: "O âncora agradece e muda de assunto.",
          correction: "The best reply is **“Thanks, Mark. Turning now to the weather.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Others expect more foot traffic.",
          transcript: "Others expect more **foot** traffic.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn16S5.mp3"),
          options: ["food", "foot", "fruit"],
          correctAnswer: "foot",
          hint: "Foot traffic = movimento de pedestres.",
          explanation: "**Foot traffic** = fluxo de pedestres.",
          correction: "You heard: “Others expect more **foot** traffic.”",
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
          say: "Officials declined to comment.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn16S6.mp3"),
          options: [
            "Officials decided to comment.",
            "Officials declined the comment.",
            "Official's decline to comment.",
            "Officials declined to comment.",
          ],
          correctAnswer: "Officials declined to comment.",
          hint: "Declined = recusaram.",
          explanation: "**Declined to comment** = não quiseram comentar.",
          correction: "You heard: **“Officials declined to comment.”**",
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

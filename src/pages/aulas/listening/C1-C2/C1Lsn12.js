import createLessonScreen from "../../LessonScreen";

// Podcasts & interviews (C1-C2), aula 2 (The main argument). Set 3 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Qual é o tema do debate no podcast?",
          lines: [
            { who: "Host", speaker: 0, text: "Is a four-day work week realistic?" },
            { who: "Guest", speaker: 1, text: "The data says yes. Productivity stays the same, and burnout drops." },
            { who: "Host", speaker: 0, text: "But not every industry can do it." },
            { who: "Guest", speaker: 1, text: "True. Hospitals can't just close on Fridays." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn12S1.mp3"),
          options: [
            "Hospital funding.",
            "Remote work.",
            "The four-day work week.",
            "Retirement age.",
          ],
          correctAnswer: "The four-day work week.",
          hint: "Ouça a pergunta inicial.",
          explanation: "Isso! **Semana de quatro dias**.",
          correction: "A resposta é **The four-day work week.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Segundo o convidado, o que acontece com a produtividade?",
          lines: [
            { who: "Host", speaker: 0, text: "Is a four-day work week realistic?" },
            { who: "Guest", speaker: 1, text: "The data says yes. Productivity stays the same, and burnout drops." },
            { who: "Host", speaker: 0, text: "But not every industry can do it." },
            { who: "Guest", speaker: 1, text: "True. Hospitals can't just close on Fridays." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn12S2.mp3"),
          options: [
            "It drops sharply.",
            "It doubles.",
            "Nobody measured it.",
            "It stays the same.",
          ],
          correctAnswer: "It stays the same.",
          hint: "Ouça Productivity...",
          explanation: "Isso! **Stays the same**.",
          correction: "A resposta é **It stays the same.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que limitação os dois reconhecem?",
          lines: [
            { who: "Host", speaker: 0, text: "Is a four-day work week realistic?" },
            { who: "Guest", speaker: 1, text: "The data says yes. Productivity stays the same, and burnout drops." },
            { who: "Host", speaker: 0, text: "But not every industry can do it." },
            { who: "Guest", speaker: 1, text: "True. Hospitals can't just close on Fridays." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn12S3.mp3"),
          options: [
            "It's too expensive.",
            "Workers don't want it.",
            "It doesn't work for every industry.",
            "It's illegal.",
          ],
          correctAnswer: "It doesn't work for every industry.",
          hint: "Ouça But not every industry.",
          explanation: "Isso! **Não serve para todo setor**.",
          correction: "A resposta é **It doesn't work for every industry.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Host",
          say: "So what's the takeaway for our listeners?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn12S4.mp3"),
          options: [
            "Takeaway is food.",
            "Experiment, but adapt it to your field.",
            "Listeners are listening.",
            "I took it away.",
          ],
          correctAnswer: "Experiment, but adapt it to your field.",
          hint: "Takeaway = mensagem principal.",
          explanation: "Dar uma conclusão prática fecha bem.",
          correction: "The best reply is **“Experiment, but adapt it to your field.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Burnout drops significantly.",
          transcript: "Burnout **drops** significantly.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn12S5.mp3"),
          options: ["drapes", "props", "drops"],
          correctAnswer: "drops",
          hint: "Quer dizer cai.",
          explanation: "**Burnout drops** = o esgotamento cai.",
          correction: "You heard: “Burnout **drops** significantly.”",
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
          say: "The jury's still out on that.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn12S6.mp3"),
          options: [
            "The jury's still out of that.",
            "The journey's still out on that.",
            "The jury's stealing out on that.",
            "The jury's still out on that.",
          ],
          correctAnswer: "The jury's still out on that.",
          hint: "Expressão: ainda não há consenso.",
          explanation: "**The jury's still out** = ainda não há conclusão.",
          correction: "You heard: **“The jury's still out on that.”**",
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

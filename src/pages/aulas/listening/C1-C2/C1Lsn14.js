import createLessonScreen from "../../LessonScreen";

// Podcasts & interviews (C1-C2), aula 4 (The skeptical host). Set 3 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o apresentador acha da afirmação?",
          lines: [
            { who: "Guest", speaker: 0, text: "This supplement can add ten years to your life." },
            { who: "Host", speaker: 1, text: "Ten years. Really. And what's that based on?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn14S1.mp3"),
          options: [
            "He's convinced.",
            "He's excited to buy it.",
            "He's skeptical.",
            "He's bored.",
          ],
          correctAnswer: "He's skeptical.",
          hint: "Really e a pergunta sobre evidências.",
          explanation: "Isso! Ele está **cético**.",
          correction: "A resposta é **He's skeptical.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o convidado responde à pressão?",
          lines: [
            { who: "Host", speaker: 0, text: "So there's no peer-reviewed study?" },
            { who: "Guest", speaker: 1, text: "Well, um, not yet, but our internal data is very promising." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn14S2.mp3"),
          options: [
            "Confidently with evidence.",
            "Evasively and nervously.",
            "Angrily.",
            "Sarcastically.",
          ],
          correctAnswer: "Evasively and nervously.",
          hint: "Um, not yet, internal data.",
          explanation: "Isso! **Evasivo e nervoso**.",
          correction: "A resposta é **Evasively and nervously.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o apresentador quer dizer?",
          lines: [
            { who: "Guest", speaker: 0, text: "Trust me, it works." },
            { who: "Host", speaker: 1, text: "Ah. Trust me. The gold standard of science." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn14S3.mp3"),
          options: [
            "Trust me is not evidence.",
            "He trusts the guest.",
            "He loves gold.",
            "Science agrees.",
          ],
          correctAnswer: "Trust me is not evidence.",
          hint: "Gold standard com ironia.",
          explanation: "Isso! **Trust me não é prova**.",
          correction: "A resposta é **Trust me is not evidence.**",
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
          say: "Isn't that a conflict of interest?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn14S4.mp3"),
          options: [
            "Interest is money.",
            "No conflict here, next question.",
            "Conflicts are bad.",
            "Fair point. I do own shares in the company.",
          ],
          correctAnswer: "Fair point. I do own shares in the company.",
          hint: "Ele aponta um conflito de interesses.",
          explanation: "Admitir com transparência é a resposta honesta.",
          correction: "The best reply is **“Fair point. I do own shares in the company.”**",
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
          say: "Huh. I didn't expect that data.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn14S5.mp3"),
          options: [
            "Data is expected.",
            "Huh?",
            "Most people don't. It surprised me too.",
            "I expected nothing.",
          ],
          correctAnswer: "Most people don't. It surprised me too.",
          hint: "Ele ficou impressionado.",
          explanation: "Reconhecer a surpresa cria conexão.",
          correction: "The best reply is **“Most people don't. It surprised me too.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That's a pretty bold claim.",
          transcript: "That's a pretty **bold** claim.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn14S6.mp3"),
          options: ["bowl", "bold", "old"],
          correctAnswer: "bold",
          hint: "Bold claim = afirmação ousada.",
          explanation: "**Bold claim** = afirmação ousada.",
          correction: "You heard: “That's a pretty **bold** claim.”",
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

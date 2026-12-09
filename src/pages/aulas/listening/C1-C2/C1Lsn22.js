import createLessonScreen from "../../LessonScreen";

// Debates & opinions (C1-C2), aula 2 (Conceding vs insisting). Set 5 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Dan está fazendo?",
          lines: [
            { who: "Elena", speaker: 0, text: "The study clearly shows the opposite." },
            { who: "Dan", speaker: 1, text: "Fair enough. I hadn't seen that study. I stand corrected." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn22S1.mp3"),
          options: [
            "Insisting he's right.",
            "Conceding the point.",
            "Changing the subject.",
            "Mocking Elena.",
          ],
          correctAnswer: "Conceding the point.",
          hint: "I stand corrected.",
          explanation: "Isso! Ele **admite que errou**.",
          correction: "A resposta é **Conceding the point.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Elena está fazendo?",
          lines: [
            { who: "Dan", speaker: 0, text: "But surely you see my point?" },
            { who: "Elena", speaker: 1, text: "I see it. I just don't buy it." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn22S2.mp3"),
          options: [
            "Agreeing with Dan.",
            "Holding her position.",
            "Apologizing.",
            "Asking for more time.",
          ],
          correctAnswer: "Holding her position.",
          hint: "I just don't buy it.",
          explanation: "Isso! Ela **mantém a posição**.",
          correction: "A resposta é **Holding her position.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o comentário do Dan implica?",
          lines: [
            { who: "Elena", speaker: 0, text: "I read one article about it, so I'm basically an expert now." },
            { who: "Dan", speaker: 1, text: "Clearly. Should we call you doctor?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn22S3.mp3"),
          options: [
            "One article doesn't make you an expert.",
            "Elena is a real doctor.",
            "Dan respects her expertise.",
            "He wants to call a doctor.",
          ],
          correctAnswer: "One article doesn't make you an expert.",
          hint: "Should we call you doctor? com ironia.",
          explanation: "Isso! **Um artigo não faz de ninguém especialista**.",
          correction: "A resposta é **One article doesn't make you an expert.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Elena",
          say: "I'm not budging on this one.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn22S4.mp3"),
          options: [
            "Budge up, then.",
            "I'm budging.",
            "This one?",
            "Fine. Let's agree to disagree.",
          ],
          correctAnswer: "Fine. Let's agree to disagree.",
          hint: "Ela não vai ceder.",
          explanation: "**Agree to disagree** encerra com respeito.",
          correction: "The best reply is **“Fine. Let's agree to disagree.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Dan",
          say: "OK, you might have a point.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn22S5.mp3"),
          options: [
            "Points are sharp.",
            "I might.",
            "Thank you. That wasn't so hard, was it?",
            "OK.",
          ],
          correctAnswer: "Thank you. That wasn't so hard, was it?",
          hint: "Ele cede, meio sem graça.",
          explanation: "Uma resposta leve e bem-humorada combina.",
          correction: "The best reply is **“Thank you. That wasn't so hard, was it?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I stand corrected.",
          transcript: "I stand **corrected**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn22S6.mp3"),
          options: ["collected", "corrected", "connected"],
          correctAnswer: "corrected",
          hint: "Quer dizer corrigido.",
          explanation: "**I stand corrected** = admito o erro.",
          correction: "You heard: “I stand **corrected**.”",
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

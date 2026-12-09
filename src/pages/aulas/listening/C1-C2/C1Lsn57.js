import createLessonScreen from "../../LessonScreen";

// Customer escalations (C1-C2), aula 2 (Calming an angry customer). Set 12 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a técnica da atendente?",
          lines: [
            { who: "Customer", speaker: 0, text: "This is ridiculous!" },
            { who: "Agent", speaker: 1, text: "You're right to be frustrated. Let's fix this together." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn57S1.mp3"),
          options: [
            "Arguing back.",
            "Ignoring him.",
            "Hanging up.",
            "Validating his feelings first.",
          ],
          correctAnswer: "Validating his feelings first.",
          hint: "You're right to be frustrated.",
          explanation: "Isso! Ela **valida o sentimento** dele.",
          correction: "A resposta é **Validating his feelings first.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como o cliente reage no final?",
          lines: [
            { who: "Agent", speaker: 0, text: "I've refunded the full amount and upgraded your shipping." },
            { who: "Customer", speaker: 1, text: "OK. Thank you. Sorry I shouted earlier." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn57S2.mp3"),
          options: [
            "He gets angrier.",
            "He hangs up.",
            "He calms down and apologizes.",
            "He asks for more.",
          ],
          correctAnswer: "He calms down and apologizes.",
          hint: "Sorry I shouted.",
          explanation: "Isso! Ele **se acalma e pede desculpas**.",
          correction: "A resposta é **He calms down and apologizes.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o atendente insinua?",
          lines: [
            { who: "Customer", speaker: 0, text: "I want compensation for my emotional damage." },
            { who: "Agent", speaker: 1, text: "For a late pizza. Noted." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn57S3.mp3"),
          options: [
            "He agrees completely.",
            "The request is excessive.",
            "He's very sorry.",
            "He'll pay right away.",
          ],
          correctAnswer: "The request is excessive.",
          hint: "For a late pizza com tom seco.",
          explanation: "Isso! Ele acha o pedido **exagerado**.",
          correction: "A resposta é **The request is excessive.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Customer",
          say: "I've been a customer for ten years!",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn57S4.mp3"),
          options: [
            "And we really value that. Let me make this right.",
            "Ten years is long.",
            "So what?",
            "I've been here too.",
          ],
          correctAnswer: "And we really value that. Let me make this right.",
          hint: "Ele está bravo e fala da fidelidade.",
          explanation: "Reconhecer a lealdade acalma.",
          correction: "The best reply is **“And we really value that. Let me make this right.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Customer",
          say: "Sorry, I know it's not your fault.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn57S5.mp3"),
          options: [
            "It's your fault.",
            "Fault is wrong.",
            "OK.",
            "No worries at all. I'd be frustrated too.",
          ],
          correctAnswer: "No worries at all. I'd be frustrated too.",
          hint: "Ele pede desculpas.",
          explanation: "Aceitar com empatia fecha bem.",
          correction: "The best reply is **“No worries at all. I'd be frustrated too.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let me make this right.",
          transcript: "Let me make this **right**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn57S6.mp3"),
          options: ["write", "right", "ride"],
          correctAnswer: "right",
          hint: "Make it right = corrigir.",
          explanation: "**Make this right** = resolver isso.",
          correction: "You heard: “Let me make this **right**.”",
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

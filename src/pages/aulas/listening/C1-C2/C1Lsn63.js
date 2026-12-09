import createLessonScreen from "../../LessonScreen";

// Feedback & difficult conversations (C1-C2), aula 3 (Letting someone go). Set 13 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "O que está acontecendo?",
          lines: [
            { who: "Manager", speaker: 0, text: "Jake, this isn't easy to say. Your role is being eliminated as part of the restructuring." },
            { who: "Jake", speaker: 1, text: "So I'm being let go?" },
            { who: "Manager", speaker: 0, text: "I'm afraid so. It's not about your performance." },
            { who: "Jake", speaker: 1, text: "When is my last day?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn63S1.mp3"),
          options: [
            "Jake is being promoted.",
            "Jake is being laid off.",
            "Jake is resigning.",
            "Jake is getting a raise.",
          ],
          correctAnswer: "Jake is being laid off.",
          hint: "Let go e eliminated.",
          explanation: "Isso! O Jake está sendo **demitido**.",
          correction: "A resposta é **Jake is being laid off.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o motivo da demissão?",
          lines: [
            { who: "Manager", speaker: 0, text: "Jake, this isn't easy to say. Your role is being eliminated as part of the restructuring." },
            { who: "Jake", speaker: 1, text: "So I'm being let go?" },
            { who: "Manager", speaker: 0, text: "I'm afraid so. It's not about your performance." },
            { who: "Jake", speaker: 1, text: "When is my last day?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn63S2.mp3"),
          options: ["A restructuring.", "Poor performance.", "Misconduct.", "Lateness."],
          correctAnswer: "A restructuring.",
          hint: "As part of the...",
          explanation: "Isso! **Reestruturação**.",
          correction: "A resposta é **A restructuring.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a gerente enfatiza?",
          lines: [
            { who: "Manager", speaker: 0, text: "Jake, this isn't easy to say. Your role is being eliminated as part of the restructuring." },
            { who: "Jake", speaker: 1, text: "So I'm being let go?" },
            { who: "Manager", speaker: 0, text: "I'm afraid so. It's not about your performance." },
            { who: "Jake", speaker: 1, text: "When is my last day?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn63S3.mp3"),
          options: [
            "It's his fault.",
            "He can stay.",
            "It's temporary.",
            "It's not about his performance.",
          ],
          correctAnswer: "It's not about his performance.",
          hint: "Ouça not about.",
          explanation: "Isso! **Não é pelo desempenho**.",
          correction: "A resposta é **It's not about his performance.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Manager",
          say: "We're offering three months' severance and a reference.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn63S4.mp3"),
          options: [
            "Severance is severe.",
            "Three months?",
            "I appreciate that. Can I get it all in writing?",
            "I'll reference it.",
          ],
          correctAnswer: "I appreciate that. Can I get it all in writing?",
          hint: "Ela explica o pacote.",
          explanation: "Agradecer e pedir por escrito é prudente.",
          correction: "The best reply is **“I appreciate that. Can I get it all in writing?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's not about your performance.",
          transcript: "It's not **about** your performance.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn63S5.mp3"),
          options: ["above", "doubt", "about"],
          correctAnswer: "about",
          hint: "É a preposição sobre.",
          explanation: "**Not about your performance** = não tem a ver com seu desempenho.",
          correction: "You heard: “It's not **about** your performance.”",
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
          say: "We'll help with the transition.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn63S6.mp3"),
          options: [
            "We'll help with the transition.",
            "We'll help with the translation.",
            "We'll help you with the transition.",
            "We helped with the transition.",
          ],
          correctAnswer: "We'll help with the transition.",
          hint: "Transition = transição.",
          explanation: "**Transition** = transição.",
          correction: "You heard: **“We'll help with the transition.”**",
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

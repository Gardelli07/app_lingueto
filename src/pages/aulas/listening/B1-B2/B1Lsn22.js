import createLessonScreen from "../../LessonScreen";

// Pharmacy & doctor (B1-B2), aula 2 (Rescheduling an appointment). Set 5 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Ellen quer remarcar?",
          lines: [
            { who: "Receptionist", speaker: 0, text: "Dr. Patel's office." },
            { who: "Ellen", speaker: 1, text: "Hi, I have an appointment on Thursday, but something came up at work." },
            { who: "Receptionist", speaker: 0, text: "No problem. Would you like to reschedule?" },
            { who: "Ellen", speaker: 1, text: "Yes, please." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn22S1.mp3"),
          options: ["She's feeling better.", "She's traveling.", "Something came up at work."],
          correctAnswer: "Something came up at work.",
          hint: "Something came up = surgiu um imprevisto.",
          explanation: "Isso! **Something came up at work**.",
          correction: "A resposta é **Something came up at work.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Receptionist",
          say: "The next opening is Monday at nine fifteen.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn22S2.mp3"),
          options: [
            "Yes, I'm open on Monday.",
            "Monday works. Thank you.",
            "Nine fifteen is a number.",
          ],
          correctAnswer: "Monday works. Thank you.",
          hint: "Ela oferece um horário.",
          explanation: "**Monday works** aceita o horário.",
          correction: "The best reply is **“Monday works. Thank you.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please arrive ten minutes early.",
          transcript: "Please arrive ten minutes **early**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn22S3.mp3"),
          options: ["early", "yearly", "earthy"],
          correctAnswer: "early",
          hint: "É o contrário de tarde.",
          explanation: "**Early** = cedo.",
          correction: "You heard: “Please arrive ten minutes **early**.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a recepcionista pede?",
          lines: [
            { who: "Receptionist", speaker: 0, text: "Please bring your insurance card and a list of your medications." },
            { who: "Ellen", speaker: 1, text: "Do I need my old test results?" },
            { who: "Receptionist", speaker: 0, text: "Only if they're from another clinic." },
            { who: "Ellen", speaker: 1, text: "They're from here." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn22S4.mp3"),
          options: [
            "Only her old test results.",
            "Nothing at all.",
            "Insurance card and a list of medications.",
          ],
          correctAnswer: "Insurance card and a list of medications.",
          hint: "Ouça depois de Please bring.",
          explanation: "Isso! **Insurance card** e **list of medications**.",
          correction: "A resposta é **Insurance card and a list of medications.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Receptionist",
          say: "There's a twenty-five dollar fee for late cancellations.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn22S5.mp3"),
          options: [
            "Yes, I'm twenty-five.",
            "Understood. I'll call at least a day ahead.",
            "Cancel the fee, please.",
          ],
          correctAnswer: "Understood. I'll call at least a day ahead.",
          hint: "Ela explica a taxa.",
          explanation: "Mostrar que entendeu é o ideal.",
          correction: "The best reply is **“Understood. I'll call at least a day ahead.”**",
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
          say: "I'd like to cancel my appointment.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn22S6.mp3"),
          options: [
            "I'd like to cancel my appointment.",
            "I'd like to confirm my appointment.",
            "I'd like to change my appointment.",
          ],
          correctAnswer: "I'd like to cancel my appointment.",
          hint: "Ouça o verbo.",
          explanation: "**Cancel** = cancelar.",
          correction: "You heard: **“I'd like to cancel my appointment.”**",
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

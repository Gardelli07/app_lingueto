import createLessonScreen from "../../LessonScreen";

// Health (A0-A1), aula 2 (Booking an appointment). Set 10 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando é a consulta?",
          lines: [
            { who: "Receptionist", speaker: 0, text: "Dr. Smith can see you on Tuesday at three." },
            { who: "Sam", speaker: 1, text: "Tuesday at three is great." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn48S1.mp3"),
          options: ["Thursday at three.", "Tuesday at three.", "Tuesday at two."],
          correctAnswer: "Tuesday at three.",
          hint: "Ouça o dia e a hora.",
          explanation: "Isso! **Tuesday at three**.",
          correction: "A resposta é **Tuesday at three.**",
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
          say: "Good morning, City Clinic.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn48S2.mp3"),
          options: ["Hi, I'd like to make an appointment.", "Good night!", "I'm a doctor."],
          correctAnswer: "Hi, I'd like to make an appointment.",
          hint: "Ela atende a ligação da clínica.",
          explanation: "**Make an appointment** = marcar uma consulta.",
          correction: "The best reply is **“Hi, I'd like to make an appointment.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can I have your date of birth?",
          transcript: "Can I have your date of **birth**?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn48S3.mp3"),
          options: ["bird", "bath", "birth"],
          correctAnswer: "birth",
          hint: "É a data de nascimento.",
          explanation: "**Date of birth** = data de nascimento.",
          correction: "You heard: “Can I have your date of **birth**?”",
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
            { who: "Receptionist", speaker: 0, text: "Please bring your insurance card." },
            { who: "Sam", speaker: 1, text: "OK, no problem." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn48S4.mp3"),
          options: ["His ID card.", "His insurance card.", "His bank card."],
          correctAnswer: "His insurance card.",
          hint: "Ouça a palavra antes de card.",
          explanation: "Isso! **Insurance card** = cartão do plano de saúde.",
          correction: "A resposta é **His insurance card.**",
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
          say: "Are you a new patient?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn48S5.mp3"),
          options: ["Yes, it's my first time.", "Yes, I'm patient.", "No, I'm sick."],
          correctAnswer: "Yes, it's my first time.",
          hint: "Ela quer saber se é sua primeira vez.",
          explanation: "**It's my first time** = É minha primeira vez.",
          correction: "The best reply is **“Yes, it's my first time.”**",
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
          say: "The doctor is running late.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn48S6.mp3"),
          options: [
            "The doctor is running away.",
            "The doctor is ready, Kate.",
            "The doctor is running late.",
          ],
          correctAnswer: "The doctor is running late.",
          hint: "É sobre atraso.",
          explanation: "**Running late** = está atrasado.",
          correction: "You heard: **“The doctor is running late.”**",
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

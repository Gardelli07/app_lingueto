import createLessonScreen from "../../LessonScreen";

// Medical conversations (C1-C2), aula 3 (Hospital scheduling). Set 10 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a cirurgia foi remarcada?",
          lines: [
            { who: "Scheduler", speaker: 0, text: "I'm calling about your procedure on the fifth. The surgeon has a conflict." },
            { who: "Vera", speaker: 1, text: "Oh. When can we reschedule?" },
            { who: "Scheduler", speaker: 0, text: "The earliest is the nineteenth." },
            { who: "Vera", speaker: 1, text: "Two weeks later? OK, if there's no other option." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn48S1.mp3"),
          options: [
            "Vera canceled.",
            "The surgeon has a conflict.",
            "The hospital is closed.",
            "The insurance denied it.",
          ],
          correctAnswer: "The surgeon has a conflict.",
          hint: "The surgeon has a conflict.",
          explanation: "Isso! **Conflito de agenda do cirurgião**.",
          correction: "A resposta é **The surgeon has a conflict.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Scheduler",
          say: "Do you need us to arrange transport?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn48S2.mp3"),
          options: [
            "Transport is a bus.",
            "I arrange things.",
            "No, I'll fly.",
            "Yes, I won't be able to drive afterward.",
          ],
          correctAnswer: "Yes, I won't be able to drive afterward.",
          hint: "Ele oferece transporte.",
          explanation: "Aceitar e explicar o motivo é claro.",
          correction: "The best reply is **“Yes, I won't be able to drive afterward.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Please don't eat after midnight.",
          transcript: "Please don't eat after **midnight**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn48S3.mp3"),
          options: ["midday", "midnight", "might"],
          correctAnswer: "midnight",
          hint: "É a meia-noite.",
          explanation: "**After midnight** = depois da meia-noite.",
          correction: "You heard: “Please don't eat after **midnight**.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Vera deve trazer?",
          lines: [
            { who: "Scheduler", speaker: 0, text: "Bring a list of your medications and someone to drive you home." },
            { who: "Vera", speaker: 1, text: "My husband can drive." },
            { who: "Scheduler", speaker: 0, text: "Perfect. Arrival time is six a.m." },
            { who: "Vera", speaker: 1, text: "That early?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn48S4.mp3"),
          options: [
            "Only her ID.",
            "Medication list and a driver.",
            "Her own food.",
            "Nothing.",
          ],
          correctAnswer: "Medication list and a driver.",
          hint: "Ouça Bring.",
          explanation: "Isso! **Lista de remédios e um motorista**.",
          correction: "A resposta é **Medication list and a driver.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Scheduler",
          say: "Arrival time is six a.m.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn48S5.mp3"),
          options: [
            "Understood. Which entrance should I use?",
            "Six is early, no.",
            "I arrive.",
            "A.m. is morning.",
          ],
          correctAnswer: "Understood. Which entrance should I use?",
          hint: "Ele informa o horário.",
          explanation: "Perguntar a entrada é prático.",
          correction: "The best reply is **“Understood. Which entrance should I use?”**",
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
          say: "You'll be under general anesthesia.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn48S6.mp3"),
          options: [
            "You'll be under local anesthesia.",
            "You won't be under general anesthesia.",
            "You'll be under general anesthesia.",
            "You'll be under general analysis.",
          ],
          correctAnswer: "You'll be under general anesthesia.",
          hint: "General ou local.",
          explanation: "**General anesthesia** = anestesia geral.",
          correction: "You heard: **“You'll be under general anesthesia.”**",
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

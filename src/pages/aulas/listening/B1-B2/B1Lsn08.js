import createLessonScreen from "../../LessonScreen";

// Renting an apartment (B1-B2), aula 3 (Calling the landlord). Set 2 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o problema?",
          lines: [
            { who: "Landlord", speaker: 0, text: "Hello, Mike speaking." },
            { who: "Carlos", speaker: 1, text: "Hi Mike, it's Carlos from 3A. The kitchen sink is leaking." },
            { who: "Landlord", speaker: 0, text: "Oh no. Is it bad?" },
            { who: "Carlos", speaker: 1, text: "There's water all over the floor." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn08S1.mp3"),
          options: [
            "The heating is broken.",
            "The kitchen sink is leaking.",
            "The door won't lock.",
          ],
          correctAnswer: "The kitchen sink is leaking.",
          hint: "Ouça a frase depois de 3A.",
          explanation: "Isso! **The sink is leaking** = a pia está vazando.",
          correction: "A resposta é **The kitchen sink is leaking.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Landlord",
          say: "Can you turn off the water under the sink?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn08S2.mp3"),
          options: [
            "I'll try. Where exactly is the valve?",
            "Yes, I turned on the TV.",
            "The sink is in the kitchen.",
          ],
          correctAnswer: "I'll try. Where exactly is the valve?",
          hint: "Ele dá uma instrução.",
          explanation: "Pedir mais detalhes para seguir a instrução é ótimo.",
          correction: "The best reply is **“I'll try. Where exactly is the valve?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'll send a plumber this afternoon.",
          transcript: "I'll send a **plumber** this afternoon.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn08S3.mp3"),
          options: ["plumper", "number", "plumber"],
          correctAnswer: "plumber",
          hint: "É o encanador.",
          explanation: "**Plumber** = encanador.",
          correction: "You heard: “I'll send a **plumber** this afternoon.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando o encanador vai chegar?",
          lines: [
            { who: "Landlord", speaker: 0, text: "The plumber can come tomorrow between nine and eleven." },
            { who: "Carlos", speaker: 1, text: "I work in the morning. Can he come after five?" },
            { who: "Landlord", speaker: 0, text: "Let me check... Yes, five thirty works." },
            { who: "Carlos", speaker: 1, text: "Perfect." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn08S4.mp3"),
          options: ["Between 9 and 11.", "At 5:30.", "At 11:30."],
          correctAnswer: "At 5:30.",
          hint: "O horário mudou no fim.",
          explanation: "Isso! Combinaram **5:30**.",
          correction: "A resposta é **At 5:30.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Landlord",
          say: "Anything else I should know about?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn08S5.mp3"),
          options: [
            "Actually, the bedroom window doesn't close properly.",
            "No, I know everything.",
            "Yes, I'm calling you.",
          ],
          correctAnswer: "Actually, the bedroom window doesn't close properly.",
          hint: "Ele pergunta se há outros problemas.",
          explanation: "Aproveitar para relatar outro problema é natural.",
          correction: "The best reply is **“Actually, the bedroom window doesn't close properly.”**",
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
          say: "Sorry for the inconvenience.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn08S6.mp3"),
          options: [
            "Sorry for the convenience.",
            "Sorry for the inconvenient.",
            "Sorry for the inconvenience.",
          ],
          correctAnswer: "Sorry for the inconvenience.",
          hint: "É um pedido de desculpas formal.",
          explanation: "**Sorry for the inconvenience** = desculpe o transtorno.",
          correction: "You heard: **“Sorry for the inconvenience.”**",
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

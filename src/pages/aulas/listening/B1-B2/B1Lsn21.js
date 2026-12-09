import createLessonScreen from "../../LessonScreen";

// Pharmacy & doctor (B1-B2), aula 1 (At the pharmacy). Set 5 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o farmacêutico recomenda?",
          lines: [
            { who: "Pharmacist", speaker: 0, text: "What symptoms do you have?" },
            { who: "Ellen", speaker: 1, text: "A sore throat and a runny nose since yesterday." },
            { who: "Pharmacist", speaker: 0, text: "Try these lozenges, and drink plenty of fluids." },
            { who: "Ellen", speaker: 1, text: "Do I need a prescription?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn21S1.mp3"),
          options: [
            "Lozenges and lots of fluids.",
            "Antibiotics.",
            "Staying in bed for a week.",
          ],
          correctAnswer: "Lozenges and lots of fluids.",
          hint: "Ouça a frase que começa com Try.",
          explanation: "Isso! **Lozenges** (pastilhas) e **plenty of fluids**.",
          correction: "A resposta é **Lozenges and lots of fluids.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I have a runny nose.",
          transcript: "I have a **runny** nose.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn21S2.mp3"),
          options: ["running", "funny", "runny"],
          correctAnswer: "runny",
          hint: "Quer dizer escorrendo.",
          explanation: "**Runny nose** = nariz escorrendo.",
          correction: "You heard: “I have a **runny** nose.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Pharmacist",
          say: "Are you taking any other medication?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn21S3.mp3"),
          options: [
            "Yes, I'm taking the bus.",
            "Just something for allergies.",
            "No, I'm a pharmacist.",
          ],
          correctAnswer: "Just something for allergies.",
          hint: "Ele quer saber se você toma outros remédios.",
          explanation: "Informar os outros remédios é importante.",
          correction: "The best reply is **“Just something for allergies.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Onde eles estão?",
          lines: [
            { who: "Pharmacist", speaker: 0, text: "Your prescription will be ready in fifteen minutes." },
            { who: "Ellen", speaker: 1, text: "Can I wait here?" },
            { who: "Pharmacist", speaker: 0, text: "Sure, there are chairs by the window." },
            { who: "Ellen", speaker: 1, text: "Thanks." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn21S4.mp3"),
          options: ["At a pharmacy.", "At a hospital room.", "At a café."],
          correctAnswer: "At a pharmacy.",
          hint: "Prescription ready.",
          explanation: "Exato! Numa **farmácia**.",
          correction: "A resposta é **At a pharmacy.**",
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
          say: "Take it with food.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn21S5.mp3"),
          options: ["Take it without food.", "Take it with fruit.", "Take it with food."],
          correctAnswer: "Take it with food.",
          hint: "Ouça with ou without.",
          explanation: "**With food** = com comida.",
          correction: "You heard: **“Take it with food.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to feel a little sleepy.",
          real: "You're gonna feel a lil sleepy.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn21S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn21S6R.mp3"),
          options: [
            "You're going to feel a little sick.",
            "You're going to feel a little sleepy.",
            "You feel a little sleepy.",
          ],
          correctAnswer: "You're going to feel a little sleepy.",
          reductions: [["going to", "gonna"], ["little", "lil"]],
          hint: "Little vira lil na fala rápida.",
          explanation: "**Sleepy** = com sono.",
          correction: "You heard: **“You're going to feel a little sleepy.”**",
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

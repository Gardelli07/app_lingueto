import createLessonScreen from "../../LessonScreen";

// Renting an apartment (B1-B2), aula 1 (Visiting the apartment). Set 2 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que está incluído no aluguel?",
          lines: [
            { who: "Landlord", speaker: 0, text: "The rent includes water and heating." },
            { who: "Carlos", speaker: 1, text: "What about electricity?" },
            { who: "Landlord", speaker: 0, text: "That's separate. It's usually around sixty a month." },
            { who: "Carlos", speaker: 1, text: "OK, good to know." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn06S1.mp3"),
          options: ["Water and heating.", "Water and electricity.", "Everything."],
          correctAnswer: "Water and heating.",
          hint: "Ouça depois de includes.",
          explanation: "Isso! **Water and heating**. A luz é à parte.",
          correction: "A resposta é **Water and heating.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The bedroom gets a lot of natural light.",
          transcript: "The bedroom gets a lot of natural **light**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn06S2.mp3"),
          options: ["life", "night", "light"],
          correctAnswer: "light",
          hint: "É a luz natural.",
          explanation: "**Natural light** = luz natural.",
          correction: "You heard: “The bedroom gets a lot of natural **light**.”",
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
          say: "So, what do you think?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn06S3.mp3"),
          options: [
            "I think, therefore I am.",
            "I like it, but it's smaller than I expected.",
            "Yes, it's an apartment.",
          ],
          correctAnswer: "I like it, but it's smaller than I expected.",
          hint: "Ele quer sua opinião.",
          explanation: "Dar uma opinião honesta com **but** é natural.",
          correction: "The best reply is **“I like it, but it's smaller than I expected.”**",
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
            { who: "Landlord", speaker: 0, text: "And this is the kitchen. Everything is brand new." },
            { who: "Carlos", speaker: 1, text: "Nice. Is the fridge included?" },
            { who: "Landlord", speaker: 0, text: "Yes, all appliances stay." },
            { who: "Carlos", speaker: 1, text: "Great." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn06S4.mp3"),
          options: [
            "Visiting an apartment for rent.",
            "In a furniture store.",
            "At a restaurant kitchen.",
          ],
          correctAnswer: "Visiting an apartment for rent.",
          hint: "Ele mostra a cozinha e os eletrodomésticos.",
          explanation: "Exato! Uma **visita a um apartamento**.",
          correction: "A resposta é **Visiting an apartment for rent.**",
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
          say: "Pets are allowed with a deposit.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn06S5.mp3"),
          options: [
            "Pets aren't allowed without a deposit.",
            "Pets are allowed in the deposit.",
            "Pets are allowed with a deposit.",
          ],
          correctAnswer: "Pets are allowed with a deposit.",
          hint: "Ouça are ou aren't.",
          explanation: "**Pets are allowed** = animais são permitidos.",
          correction: "You heard: **“Pets are allowed with a deposit.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "When are you going to decide?",
          real: "When're ya gonna decide?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn06S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn06S6R.mp3"),
          options: [
            "When did you decide?",
            "When are you going to decide?",
            "Where are you going to decide?",
          ],
          correctAnswer: "When are you going to decide?",
          reductions: [["are you", "'re ya"], ["going to", "gonna"]],
          hint: "As palavras se juntam no meio.",
          explanation: "Muito bem!",
          correction: "You heard: **“When are you going to decide?”**",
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

import createLessonScreen from "../../LessonScreen";

// Accents of the english-speaking world (C1-C2), aula 1 (American vs British). Set 15 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que sotaques você ouve?",
          lines: [
            { who: "Megan", speaker: 0, text: "Hey, wanna grab some fries?" },
            { who: "Oliver", speaker: 1, text: "You mean chips? Brilliant, I'm starving." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn71S1.mp3"),
          options: [
            "Both American.",
            "Both British.",
            "American, then British.",
            "British, then Australian.",
          ],
          correctAnswer: "American, then British.",
          hint: "Fries vs chips também dá pista.",
          explanation: "Isso! **Americana e britânico**.",
          correction: "A resposta é **American, then British.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Para o Oliver, o que significa chips?",
          lines: [
            { who: "Megan", speaker: 0, text: "Do you want chips with that?" },
            { who: "Oliver", speaker: 1, text: "Chips? Oh, you mean crisps. No, I'd like proper chips. Fries, to you." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn71S2.mp3"),
          options: ["French fries.", "Potato crisps in a bag.", "Computer chips.", "Cookies."],
          correctAnswer: "French fries.",
          hint: "Fries, to you.",
          explanation: "Isso! Para britânicos, **chips = batata frita**.",
          correction: "A resposta é **French fries.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Onde fica o apartamento do Oliver?",
          lines: [
            { who: "Megan", speaker: 0, text: "So you live on the first floor?" },
            { who: "Oliver", speaker: 1, text: "Ground floor, actually. First floor's one up from that." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn71S3.mp3"),
          options: [
            "One floor up.",
            "In the basement.",
            "On the top floor.",
            "On the street level.",
          ],
          correctAnswer: "On the street level.",
          hint: "Ground floor = térreo.",
          explanation: "Isso! No **térreo** (ground floor).",
          correction: "A resposta é **On the street level.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Oliver",
          say: "Fancy a cuppa?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn71S4.mp3"),
          options: [
            "Fancy is elegant.",
            "A cup of what?",
            "I'd love a cup of tea, thanks.",
            "I'm fancy.",
          ],
          correctAnswer: "I'd love a cup of tea, thanks.",
          hint: "Fancy a cuppa? = quer um chá?",
          explanation: "**Cuppa** = xícara de chá.",
          correction: "The best reply is **“I'd love a cup of tea, thanks.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Megan",
          say: "Oliver, you're gonna need an umbrella. It's pouring.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn71S5.mp3"),
          options: [
            "Pour me some.",
            "[strong British accent] Typical. Proper British weather.",
            "Umbrella is good.",
            "I'm gonna.",
          ],
          correctAnswer: "[strong British accent] Typical. Proper British weather.",
          hint: "Ela avisa da chuva.",
          explanation: "Ironia sobre o clima é muito britânica.",
          correction: "The best reply is **“[strong British accent] Typical. Proper British weather.”**",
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
          say: "I'll ring you later.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn71S6.mp3"),
          options: [
            "I'll ring you later.",
            "I'll bring you later.",
            "I'll ring you letter.",
            "I'll ring you lately.",
          ],
          correctAnswer: "I'll ring you later.",
          hint: "Ring = telefonar (britânico).",
          explanation: "**Ring you** = te ligar.",
          correction: "You heard: **“I'll ring you later.”**",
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

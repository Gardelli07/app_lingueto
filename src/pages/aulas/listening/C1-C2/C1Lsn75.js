import createLessonScreen from "../../LessonScreen";

// Accents of the english-speaking world (C1-C2), aula 5 (Review of the set). Set 15 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "De onde provavelmente é o Oliver?",
          lines: [
            { who: "Oliver", speaker: 0, text: "I'm knackered. Fancy a takeaway tonight?" },
            { who: "Megan", speaker: 1, text: "A what?" },
            { who: "Oliver", speaker: 0, text: "Takeout, love. Takeout." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn75S1.mp3"),
          options: ["Australia.", "The southern US.", "New York.", "The UK."],
          correctAnswer: "The UK.",
          hint: "Knackered, takeaway e love.",
          explanation: "Isso! **Do Reino Unido**.",
          correction: "A resposta é **The UK.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm absolutely knackered.",
          transcript: "I'm absolutely **knackered**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn75S2.mp3"),
          options: ["knocked", "cracked", "knackered"],
          correctAnswer: "knackered",
          hint: "Knackered = exausto (britânico).",
          explanation: "**Knackered** = morto de cansaço.",
          correction: "You heard: “I'm absolutely **knackered**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Jack",
          say: "Reckon it'll rain this arvo?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn75S3.mp3"),
          options: [
            "Probably. Better bring a brolly.",
            "Reckon is a word.",
            "Arvo is a fruit.",
            "Rain reckons.",
          ],
          correctAnswer: "Probably. Better bring a brolly.",
          hint: "Reckon = acha; arvo = tarde.",
          explanation: "**Brolly** = guarda-chuva (gíria britânica/australiana).",
          correction: "The best reply is **“Probably. Better bring a brolly.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to head out.",
          real: "I'm gonna head out.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn75S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn75S4R.mp3"),
          options: [
            "I'm going to head up.",
            "I'll head out.",
            "I'm going to head out.",
            "I'm going to hand out.",
          ],
          correctAnswer: "I'm going to head out.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm going to head out.”**",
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
          say: "Cheers, mate. See you later.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn75S5.mp3"),
          options: [
            "Cheers, mate. See you, Lena.",
            "Cheers, mate. See you later.",
            "Cheers, Matt. See you later.",
            "Cheer, mate. See you later.",
          ],
          correctAnswer: "Cheers, mate. See you later.",
          hint: "Cheers = obrigado/tchau.",
          explanation: "**Cheers** = valeu / tchau.",
          correction: "You heard: **“Cheers, mate. See you later.”**",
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
          question: "O que está acontecendo?",
          lines: [
            { who: "Ana", speaker: 0, text: "Wait, so a pants in the UK is underwear?" },
            { who: "Oliver", speaker: 1, text: "Yes! Trousers are what you'd call pants." },
            { who: "Ana", speaker: 0, text: "That explains the weird look I got this morning." },
            { who: "Oliver", speaker: 1, text: "Oh no." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn75S6.mp3"),
          options: [
            "They're laughing about a vocabulary mix-up.",
            "Ana is buying pants.",
            "Oliver is angry.",
            "They're at a clothing store.",
          ],
          correctAnswer: "They're laughing about a vocabulary mix-up.",
          hint: "Pants vs trousers.",
          explanation: "Isso! Uma **confusão de vocabulário**.",
          correction: "A resposta é **They're laughing about a vocabulary mix-up.**",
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

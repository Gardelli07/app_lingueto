import createLessonScreen from "../../LessonScreen";

// Accents of the english-speaking world (C1-C2), aula 3 (Fast New York English). Set 15 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you looking at?",
          real: "Whatcha lookin' at?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn73S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn73S1R.mp3"),
          options: [
            "What are you cooking at?",
            "Who are you looking at?",
            "What are you looking for?",
            "What are you looking at?",
          ],
          correctAnswer: "What are you looking at?",
          reductions: [["what are you", "whatcha"], ["looking", "lookin'"]],
          hint: "Whatcha lookin'.",
          explanation: "Muito bem!",
          correction: "You heard: **“What are you looking at?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Forget about it.",
          real: "Fuhgeddaboudit.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn73S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn73S2R.mp3"),
          options: [
            "Forget it, Bud.",
            "Forgot about it.",
            "Forget about it.",
            "For getting about it.",
          ],
          correctAnswer: "Forget about it.",
          reductions: [["forget about it", "fuhgeddaboudit"]],
          hint: "A frase inteira vira uma palavra.",
          explanation: "**Fuhgeddaboudit** = esquece / nem pensar (clássico de Nova York).",
          correction: "You heard: **“Forget about it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want coffee or what?",
          real: "Ya want cawfee or what?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn73S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn73S3R.mp3"),
          options: [
            "Do you want toffee or what?",
            "Do you want coffee or what?",
            "Do you want coffee, or water?",
            "Did you want coffee or what?",
          ],
          correctAnswer: "Do you want coffee or what?",
          reductions: [["do you", "ya"], ["coffee", "cawfee"]],
          hint: "Coffee vira cawfee no sotaque nova-iorquino.",
          explanation: "**Cawfee** = coffee em Nova York.",
          correction: "You heard: **“Do you want coffee or what?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm walkin' here!",
          transcript: "I'm walkin' **here**!",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn73S4.mp3"),
          options: ["here", "hair", "her"],
          correctAnswer: "here",
          hint: "Frase clássica de NY: onde ele está andando?",
          explanation: "**I'm walking here!** = tô passando!",
          correction: "You heard: “I'm walkin' **here**!”",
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
          say: "Grab a slice on the corner.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn73S5.mp3"),
          options: [
            "Grab a slice on the corner.",
            "Grab a slice on the counter.",
            "Grab some ice on the corner.",
            "Grab a slice at the corner.",
          ],
          correctAnswer: "Grab a slice on the corner.",
          hint: "Slice = fatia de pizza.",
          explanation: "**A slice** = uma fatia de pizza.",
          correction: "You heard: **“Grab a slice on the corner.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Vendor",
          say: "Whaddaya want, pal?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn73S6.mp3"),
          options: [
            "I want a pal.",
            "Whadda?",
            "Two hot dogs, everything on 'em.",
            "Nothing, pal.",
          ],
          correctAnswer: "Two hot dogs, everything on 'em.",
          hint: "O vendedor é direto.",
          explanation: "Responder direto, no mesmo ritmo.",
          correction: "The best reply is **“Two hot dogs, everything on 'em.”**",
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

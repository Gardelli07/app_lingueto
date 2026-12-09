import createLessonScreen from "../../LessonScreen";

// News & radio (C1-C2), aula 4 (Traffic and weather report at speed). Set 4 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Expect delays on the interstate going into the city.",
          real: "Expect delays on the interstate goin' inta the city.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn19S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn19S1R.mp3"),
          options: [
            "Expect delays on the interstate going out of the city.",
            "Expect delays on the interstate going into the city.",
            "Expect a delay on the interstate going into the city.",
            "Expect delays on the highway going into the city.",
          ],
          correctAnswer: "Expect delays on the interstate going into the city.",
          reductions: [["going into", "goin' inta"]],
          hint: "Going into vira goin' inta.",
          explanation: "**Interstate** = rodovia interestadual.",
          correction: "You heard: **“Expect delays on the interstate going into the city.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're looking at a high of seventy-two.",
          real: "We're lookin' at a high of seventy-two.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn19S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn19S2R.mp3"),
          options: [
            "We're looking at a high of seventy-two.",
            "We're looking at a low of seventy-two.",
            "We're looking at a high of sixty-two.",
            "We were looking at a high of seventy-two.",
          ],
          correctAnswer: "We're looking at a high of seventy-two.",
          reductions: [["looking", "lookin'"]],
          hint: "O -ing perde o g.",
          explanation: "**A high of** = máxima de.",
          correction: "You heard: **“We're looking at a high of seventy-two.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to want to grab an umbrella.",
          real: "You're gonna wanna grab an umbrella.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn19S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn19S3R.mp3"),
          options: [
            "You're going to want to grab a jacket.",
            "You want to grab an umbrella.",
            "You're going to grab an umbrella.",
            "You're going to want to grab an umbrella.",
          ],
          correctAnswer: "You're going to want to grab an umbrella.",
          reductions: [["going to", "gonna"], ["want to", "wanna"]],
          hint: "Gonna wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“You're going to want to grab an umbrella.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "There's a fender bender on Fifth.",
          transcript: "There's a fender **bender** on Fifth.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn19S4.mp3"),
          options: ["blender", "bander", "bender"],
          correctAnswer: "bender",
          hint: "Fender bender = batida leve.",
          explanation: "**Fender bender** = batidinha.",
          correction: "You heard: “There's a fender **bender** on Fifth.”",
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
          say: "Traffic's backed up for about three miles.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn19S5.mp3"),
          options: [
            "Traffic's backed up for about two miles.",
            "Traffic's packed up for about three miles.",
            "Traffic's backed up for about three miles.",
            "Traffic's backing up for about three minutes.",
          ],
          correctAnswer: "Traffic's backed up for about three miles.",
          hint: "Ouça o número e a unidade.",
          explanation: "**Backed up** = congestionado.",
          correction: "You heard: **“Traffic's backed up for about three miles.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Anchor",
          say: "Any good news for the weekend?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn19S6.mp3"),
          options: [
            "Sunny and seventy-five both days!",
            "News is good.",
            "Weekends are news.",
            "I'm the weather.",
          ],
          correctAnswer: "Sunny and seventy-five both days!",
          hint: "Ela pede a previsão do fim de semana.",
          explanation: "Uma previsão animada responde bem.",
          correction: "The best reply is **“Sunny and seventy-five both days!”**",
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

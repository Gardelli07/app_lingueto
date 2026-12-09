import createLessonScreen from "../../LessonScreen";

// Social media (B1-B2), aula 2 (Influencer talk: kinda, like, literally). Set 12 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "This is literally the best thing ever.",
          real: "This is litrally the best thing ever.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn57S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn57S1R.mp3"),
          options: [
            "This is literally the best thing ever.",
            "This is literally the best day ever.",
            "This is really the best thing ever.",
          ],
          correctAnswer: "This is literally the best thing ever.",
          reductions: [["literally", "litrally"]],
          hint: "Literally perde uma sílaba.",
          explanation: "**Literally** = literalmente (usado para exagerar).",
          correction: "You heard: **“This is literally the best thing ever.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm kind of obsessed with it.",
          real: "I'm kinda obsessed with it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn57S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn57S2R.mp3"),
          options: [
            "I'm kind of impressed with it.",
            "I'm so obsessed with it.",
            "I'm kind of obsessed with it.",
          ],
          correctAnswer: "I'm kind of obsessed with it.",
          reductions: [["kind of", "kinda"]],
          hint: "Kind of vira kinda.",
          explanation: "**Kinda obsessed** = meio obcecado.",
          correction: "You heard: **“I'm kind of obsessed with it.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You have got to try this.",
          real: "Ya gotta try this.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn57S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn57S3R.mp3"),
          options: ["You have to buy this.", "You have got to try this.", "You've got this."],
          correctAnswer: "You have got to try this.",
          reductions: [["you have", "ya"], ["got to", "gotta"]],
          hint: "Ya gotta = you have got to.",
          explanation: "Muito bem!",
          correction: "You heard: **“You have got to try this.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's, like, so good.",
          transcript: "It's, **like**, so good.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn57S4.mp3"),
          options: ["like", "light", "lake"],
          correctAnswer: "like",
          hint: "É a palavra de preenchimento mais comum.",
          explanation: "**Like** aqui não tem significado: é só um preenchimento.",
          correction: "You heard: “It's, **like**, so good.”",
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
          say: "Smash that like button.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn57S5.mp3"),
          options: [
            "Smash that light button.",
            "Smash that like bottom.",
            "Smash that like button.",
          ],
          correctAnswer: "Smash that like button.",
          hint: "É a frase clássica de youtuber.",
          explanation: "**Smash the like button** = deixa o like.",
          correction: "You heard: **“Smash that like button.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Hannah",
          say: "Wanna collab on a video?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn57S6.mp3"),
          options: ["Collab is a word.", "Sure! What's the idea?", "I'm a video."],
          correctAnswer: "Sure! What's the idea?",
          hint: "Collab = colaboração.",
          explanation: "Aceitar e perguntar a ideia é natural.",
          correction: "The best reply is **“Sure! What's the idea?”**",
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

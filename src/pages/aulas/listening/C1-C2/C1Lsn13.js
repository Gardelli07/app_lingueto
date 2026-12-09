import createLessonScreen from "../../LessonScreen";

// Podcasts & interviews (C1-C2), aula 3 (Fillers and hesitation: y'know, I mean). Set 3 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You know, I mean, it's complicated.",
          real: "Y'know, I mean, it's complicated.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn13S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn13S1R.mp3"),
          options: [
            "You know, I mean, it's complicated.",
            "You know, I mean, it's complete.",
            "I know, I mean, it's complicated.",
            "You know, it means it's complicated.",
          ],
          correctAnswer: "You know, I mean, it's complicated.",
          reductions: [["you know", "y'know"]],
          hint: "You know vira y'know.",
          explanation: "**Y'know, I mean** = preenchimentos comuns.",
          correction: "You heard: **“You know, I mean, it's complicated.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "It's sort of, like, a gray area.",
          real: "It's sorta, like, a gray area.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn13S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn13S2R.mp3"),
          options: [
            "It's sort of, like, a great area.",
            "It's a sort of gray area.",
            "It's sort of, like, a gray area.",
            "It's sort of, like, a gray era.",
          ],
          correctAnswer: "It's sort of, like, a gray area.",
          reductions: [["sort of", "sorta"]],
          hint: "Sort of vira sorta.",
          explanation: "**Gray area** = zona cinzenta.",
          correction: "You heard: **“It's sort of, like, a gray area.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I don't know if that makes sense.",
          real: "I dunno if that makes sense.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn13S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn13S3R.mp3"),
          options: [
            "I don't know if that makes cents.",
            "I don't know if that makes sense.",
            "I know that makes sense.",
            "I don't know what makes sense.",
          ],
          correctAnswer: "I don't know if that makes sense.",
          reductions: [["don't know", "dunno"]],
          hint: "Dunno = don't know.",
          explanation: "Muito bem!",
          correction: "You heard: **“I don't know if that makes sense.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's, um, kind of hard to explain.",
          transcript: "It's, um, kind of **hard** to explain.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn13S4.mp3"),
          options: ["hard", "heart", "hired"],
          correctAnswer: "hard",
          hint: "Quer dizer difícil.",
          explanation: "**Hard to explain** = difícil de explicar.",
          correction: "You heard: “It's, um, kind of **hard** to explain.”",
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
          say: "I guess what I'm trying to say is...",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn13S5.mp3"),
          options: [
            "I guess what I'm trying to see is...",
            "I guessed what I was trying to say...",
            "I guess what I'm crying to say is...",
            "I guess what I'm trying to say is...",
          ],
          correctAnswer: "I guess what I'm trying to say is...",
          hint: "Ouça o verbo final.",
          explanation: "**What I'm trying to say** = o que estou tentando dizer.",
          correction: "You heard: **“I guess what I'm trying to say is...”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Host",
          say: "Could you unpack that a little?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn13S6.mp3"),
          options: [
            "Sure. Basically, the rules weren't written for AI.",
            "I unpacked my bags.",
            "A little is small.",
            "Could you?",
          ],
          correctAnswer: "Sure. Basically, the rules weren't written for AI.",
          hint: "Unpack = explicar melhor.",
          explanation: "Explicar com **Basically** é natural.",
          correction: "The best reply is **“Sure. Basically, the rules weren't written for AI.”**",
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

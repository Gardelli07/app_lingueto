import createLessonScreen from "../../LessonScreen";

// Sarcasm & humor (C1-C2), aula 4 (Banter between friends). Set 6 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Real speech: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What are you talking about?",
          real: "Whatcha talkin' about?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn29S1.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn29S1R.mp3"),
          options: [
            "What are you talking about?",
            "What are you walking about?",
            "What are we talking about?",
            "Who are you talking about?",
          ],
          correctAnswer: "What are you talking about?",
          reductions: [["what are you", "whatcha"], ["talking", "talkin'"]],
          hint: "Whatcha talkin'.",
          explanation: "Muito bem!",
          correction: "You heard: **“What are you talking about?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You've got to be kidding me.",
          real: "You gotta be kiddin' me.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn29S2.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn29S2R.mp3"),
          options: [
            "You've got to be kidding him.",
            "You have to be kind to me.",
            "You've got to be kidding me.",
            "You've got to be with me.",
          ],
          correctAnswer: "You've got to be kidding me.",
          reductions: [["you've got to", "you gotta"], ["kidding", "kiddin'"]],
          hint: "Gotta be kiddin'.",
          explanation: "**You gotta be kidding me** = só pode ser brincadeira.",
          correction: "You heard: **“You've got to be kidding me.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I told you so.",
          real: "I tolja so.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn29S3.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn29S3R.mp3"),
          options: ["I told them so.", "I told you so.", "I told you, Joe.", "I sold you so."],
          correctAnswer: "I told you so.",
          reductions: [["told you", "tolja"]],
          hint: "Told you vira tolja.",
          explanation: "**I told you so** = eu avisei.",
          correction: "You heard: **“I told you so.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Get outta here!",
          transcript: "Get **outta** here!",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn29S4.mp3"),
          options: ["otter", "outta", "auto"],
          correctAnswer: "outta",
          hint: "Out of vira outta.",
          explanation: "**Get outta here!** = Fala sério! / Não acredito!",
          correction: "You heard: “Get **outta** here!”",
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
          say: "Dude, you're such a nerd.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn29S5.mp3"),
          options: [
            "Dude, you're such a nerve.",
            "Dude, you were such a nerd.",
            "Dude, you're so much a nerd.",
            "Dude, you're such a nerd.",
          ],
          correctAnswer: "Dude, you're such a nerd.",
          hint: "Ouça o substantivo final.",
          explanation: "**Nerd** = nerd. Provocação carinhosa.",
          correction: "You heard: **“Dude, you're such a nerd.”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Callum",
          say: "Nice shirt. Did your grandma pick it?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn29S6.mp3"),
          options: [
            "Yes, she did.",
            "Grandma is nice.",
            "Ha! At least I don't dress like a traffic cone.",
            "I picked it.",
          ],
          correctAnswer: "Ha! At least I don't dress like a traffic cone.",
          hint: "É uma provocação de amigo.",
          explanation: "Devolver a provocação com humor é o jogo.",
          correction: "The best reply is **“Ha! At least I don't dress like a traffic cone.”**",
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

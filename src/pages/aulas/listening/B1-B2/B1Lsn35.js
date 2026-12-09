import createLessonScreen from "../../LessonScreen";

// Dating (B1-B2), aula 5 (Review of the set). Set 7 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Onde será o segundo encontro?",
          lines: [
            { who: "Ryan", speaker: 0, text: "How about a picnic in the park on Sunday?" },
            { who: "Jess", speaker: 1, text: "Sounds perfect. I'll bring dessert." },
            { who: "Ryan", speaker: 0, text: "And I'll bring sandwiches." },
            { who: "Jess", speaker: 1, text: "It's a plan!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn35S1.mp3"),
          options: ["A movie theater.", "A picnic in the park.", "A restaurant."],
          correctAnswer: "A picnic in the park.",
          hint: "Ouça a proposta.",
          explanation: "Isso! **A picnic in the park**.",
          correction: "A resposta é **A picnic in the park.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We have a lot in common.",
          transcript: "We have a lot in **common**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn35S2.mp3"),
          options: ["common", "comment", "coming"],
          correctAnswer: "common",
          hint: "Quer dizer em comum.",
          explanation: "**In common** = em comum.",
          correction: "You heard: “We have a lot in **common**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Jess",
          say: "So... are we, like, dating now?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn35S3.mp3"),
          options: ["Dating is an app.", "Now is Sunday.", "I'd like that. Would you?"],
          correctAnswer: "I'd like that. Would you?",
          hint: "Ela pergunta sobre o relacionamento.",
          explanation: "Responder com sinceridade e devolver a pergunta é fofo.",
          correction: "The best reply is **“I'd like that. Would you?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to tell you something.",
          real: "I gotta tell ya something.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn35S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn35S4R.mp3"),
          options: [
            "I've got to tell you nothing.",
            "I've got to tell you something.",
            "I want to tell you something.",
          ],
          correctAnswer: "I've got to tell you something.",
          reductions: [["got to", "gotta"], ["you", "ya"]],
          hint: "Got to vira gotta.",
          explanation: "Muito bem!",
          correction: "You heard: **“I've got to tell you something.”**",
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
          say: "She's out of my league.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn35S5.mp3"),
          options: ["She's out of my league.", "She's out of my leg.", "She's out of my lake."],
          correctAnswer: "She's out of my league.",
          hint: "É uma expressão: boa demais para mim.",
          explanation: "**Out of my league** = bom demais para mim.",
          correction: "You heard: **“She's out of my league.”**",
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
            { who: "Mom", speaker: 0, text: "You must be Jess! Ryan talks about you all the time." },
            { who: "Jess", speaker: 1, text: "Nice to meet you, Mrs. Cole." },
            { who: "Mom", speaker: 0, text: "Please, call me Linda." },
            { who: "Jess", speaker: 1, text: "OK, Linda. Thank you for having me." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn35S6.mp3"),
          options: [
            "Ryan is meeting Jess's mom.",
            "They're at a wedding.",
            "Jess is meeting Ryan's mom.",
          ],
          correctAnswer: "Jess is meeting Ryan's mom.",
          hint: "This is my mom.",
          explanation: "Isso! A Jess está **conhecendo a mãe do Ryan**.",
          correction: "A resposta é **Jess is meeting Ryan's mom.**",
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

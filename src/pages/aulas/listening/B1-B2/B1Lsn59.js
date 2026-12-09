import createLessonScreen from "../../LessonScreen";

// Social media (B1-B2), aula 4 (A podcast clip). Set 12 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que é o podcast?",
          lines: [
            { who: "Host", speaker: 0, text: "Today we're talking about screen time. How much is too much?" },
            { who: "Guest", speaker: 1, text: "Honestly, most adults spend over seven hours a day on screens." },
            { who: "Host", speaker: 0, text: "Seven hours? That's almost a full work day." },
            { who: "Guest", speaker: 1, text: "Exactly." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn59S1.mp3"),
          options: ["Healthy food.", "Screen time.", "Travel tips."],
          correctAnswer: "Screen time.",
          hint: "Ouça o tema anunciado.",
          explanation: "Isso! **Screen time** = tempo de tela.",
          correction: "A resposta é **Screen time.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantas horas por dia os adultos passam em telas?",
          lines: [
            { who: "Host", speaker: 0, text: "Today we're talking about screen time. How much is too much?" },
            { who: "Guest", speaker: 1, text: "Honestly, most adults spend over seven hours a day on screens." },
            { who: "Host", speaker: 0, text: "Seven hours? That's almost a full work day." },
            { who: "Guest", speaker: 1, text: "Exactly." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn59S2.mp3"),
          options: ["Over seven hours.", "About two hours.", "Over eleven hours."],
          correctAnswer: "Over seven hours.",
          hint: "Ouça o convidado.",
          explanation: "Isso! **Over seven hours**.",
          correction: "A resposta é **Over seven hours.**",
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
          say: "So what's your advice?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn59S3.mp3"),
          options: [
            "Advice is free.",
            "I'm on a screen.",
            "Turn off notifications and set screen-free hours.",
          ],
          correctAnswer: "Turn off notifications and set screen-free hours.",
          hint: "Ele pede um conselho.",
          explanation: "Dar dicas práticas responde bem.",
          correction: "The best reply is **“Turn off notifications and set screen-free hours.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "How much is too much?",
          transcript: "How **much** is too much?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn59S4.mp3"),
          options: ["match", "much", "mush"],
          correctAnswer: "much",
          hint: "É sobre quantidade.",
          explanation: "**Too much** = demais.",
          correction: "You heard: “How **much** is too much?”",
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
          say: "Let's take a quick break.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn59S5.mp3"),
          options: [
            "Let's take a quick break.",
            "Let's take a quick brake.",
            "Let's make a quick break.",
          ],
          correctAnswer: "Let's take a quick break.",
          hint: "É o intervalo do podcast.",
          explanation: "**Take a break** = fazer um intervalo.",
          correction: "You heard: **“Let's take a quick break.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to be right back.",
          real: "We're gonna be right back.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn59S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn59S6R.mp3"),
          options: [
            "We're going to be back tomorrow.",
            "We'll be right back.",
            "We're going to be right back.",
          ],
          correctAnswer: "We're going to be right back.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“We're going to be right back.”**",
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

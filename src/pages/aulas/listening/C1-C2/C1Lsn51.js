import createLessonScreen from "../../LessonScreen";

// Overheard (with noise) (C1-C2), aula 1 (A conversation in a busy café). Set 11 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Sobre o que as pessoas na mesa ao lado estão falando?",
          lines: [
            { who: "Woman", speaker: 0, text: "So I told him, if you move to Berlin, you're moving alone." },
            { who: "Friend", speaker: 1, text: "You didn't!" },
            { who: "Woman", speaker: 0, text: "I did. And now he's actually thinking about staying." },
            { who: "Friend", speaker: 1, text: "Wow. Bold move." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn51S1.mp3"),
          options: [
            "She's moving to Berlin alone.",
            "Her friend is moving.",
            "They're planning a vacation.",
            "Her partner might move abroad.",
          ],
          correctAnswer: "Her partner might move abroad.",
          hint: "If you move to Berlin...",
          explanation: "Isso! O parceiro dela **pode se mudar** para Berlim.",
          correction: "A resposta é **Her partner might move abroad.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Sorry, is anyone sitting here?",
          transcript: "Sorry, is anyone **sitting** here?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn51S2.mp3"),
          options: ["setting", "sitter", "sitting"],
          correctAnswer: "sitting",
          hint: "Pergunta se o lugar está ocupado.",
          explanation: "**Is anyone sitting here?** = este lugar está ocupado?",
          correction: "You heard: “Sorry, is anyone **sitting** here?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Barista",
          say: "Oat latte for... Sam?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn51S3.mp3"),
          options: ["That's me! Thanks.", "Sam is oat.", "Latte for me?", "Who?"],
          correctAnswer: "That's me! Thanks.",
          hint: "O barista chama seu pedido.",
          explanation: "**That's me!** pega o pedido.",
          correction: "The best reply is **“That's me! Thanks.”**",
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
          question: "Onde a conversa acontece?",
          lines: [
            { who: "Barista", speaker: 0, text: "Large cold brew for Nadia!" },
            { who: "Nadia", speaker: 1, text: "That's mine, thanks! Wow, it's so loud in here." },
            { who: "Barista", speaker: 0, text: "Sorry, it's the morning rush. The patio is quieter." },
            { who: "Nadia", speaker: 1, text: "Good idea." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn51S4.mp3"),
          options: ["In a library.", "In an office.", "In a noisy café.", "On a train."],
          correctAnswer: "In a noisy café.",
          hint: "Cold brew e morning rush.",
          explanation: "Isso! Num **café barulhento**.",
          correction: "A resposta é **In a noisy café.**",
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
          say: "I can barely hear myself think.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn51S5.mp3"),
          options: [
            "I can barely hear my sister think.",
            "I can barely hear myself think.",
            "I can't hear myself think.",
            "I can barely hear myself drink.",
          ],
          correctAnswer: "I can barely hear myself think.",
          hint: "Expressão: muito barulho.",
          explanation: "**Can barely hear myself think** = barulho demais.",
          correction: "You heard: **“I can barely hear myself think.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to grab us a table.",
          real: "I'm gonna grab us a table.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn51S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn51S6R.mp3"),
          options: [
            "I'm going to grab us a table.",
            "I'm going to grab a table.",
            "I'm going to grab us a cable.",
            "I grabbed us a table.",
          ],
          correctAnswer: "I'm going to grab us a table.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm going to grab us a table.”**",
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

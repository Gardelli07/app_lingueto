import createLessonScreen from "../../LessonScreen";

// Debates & opinions (C1-C2), aula 4 (Can have / can't have at speed). Set 5 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Can/can't: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "You can't have it both ways.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn24S1.mp3"),
          options: [
            "You can have it both ways.",
            "You can't have it both ways.",
            "You can't have it most ways.",
            "You can't have both of them.",
          ],
          correctAnswer: "You can't have it both ways.",
          hint: "Expressão com can't.",
          explanation: "**Can't have it both ways** = não dá para ter tudo.",
          correction: "You heard: **“You can't have it both ways.”**",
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
          say: "They can't have known about it.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn24S2.mp3"),
          options: [
            "They can have known about it.",
            "They can't have noticed it.",
            "They couldn't have known about it.",
            "They can't have known about it.",
          ],
          correctAnswer: "They can't have known about it.",
          hint: "Can't have + particípio = impossível que.",
          explanation: "**Can't have known** = não podem ter sabido.",
          correction: "You heard: **“They can't have known about it.”**",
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
          say: "We can afford to wait a bit.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn24S3.mp3"),
          options: [
            "We can't afford to wait a bit.",
            "We can afford to wait a lot.",
            "We can afford to wait a bit.",
            "We could afford to wait a bit.",
          ],
          correctAnswer: "We can afford to wait a bit.",
          hint: "Ouça can com som fraco.",
          explanation: "**Can afford to wait** = podemos esperar.",
          correction: "You heard: **“We can afford to wait a bit.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can't stress this enough.",
          transcript: "I can't **stress** this enough.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn24S4.mp3"),
          options: ["dress", "stress", "stretch"],
          correctAnswer: "stress",
          hint: "Stress aqui = enfatizar.",
          explanation: "**Can't stress this enough** = nunca é demais enfatizar.",
          correction: "You heard: “I can't **stress** this enough.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You can't argue with the results.",
          transcript: "You can't **argue** with the results.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn24S5.mp3"),
          options: ["agree", "argued", "argue"],
          correctAnswer: "argue",
          hint: "Quer dizer discutir.",
          explanation: "**Can't argue with** = não dá para contestar.",
          correction: "You heard: “You can't **argue** with the results.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Elena conclui?",
          lines: [
            { who: "Dan", speaker: 0, text: "He says he didn't see the email." },
            { who: "Elena", speaker: 1, text: "He can't have missed it. It was flagged urgent and he replied to the one right after it." },
            { who: "Dan", speaker: 0, text: "Hm, so he's lying?" },
            { who: "Elena", speaker: 1, text: "Or very selective." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn24S6.mp3"),
          options: [
            "He definitely didn't see it.",
            "The email was never sent.",
            "Dan sent the email.",
            "He almost certainly saw the email.",
          ],
          correctAnswer: "He almost certainly saw the email.",
          hint: "Can't have missed it = impossível ter perdido.",
          explanation: "Isso! Ele **quase certamente viu**.",
          correction: "A resposta é **He almost certainly saw the email.**",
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

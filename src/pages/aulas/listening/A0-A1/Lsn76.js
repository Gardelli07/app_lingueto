import createLessonScreen from "../../LessonScreen";

// Problems & complaints (A0-A1), aula 5 (Review of the set). Set 15 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que está errado com o quarto?",
          lines: [
            { who: "Grace", speaker: 0, text: "Excuse me, my room is very dirty." },
            { who: "Receptionist", speaker: 1, text: "I'm so sorry. I'll send someone now." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn76S1.mp3"),
          options: ["It's dirty.", "It's small.", "It's cold."],
          correctAnswer: "It's dirty.",
          hint: "Ouça o adjetivo.",
          explanation: "Isso! **Dirty** = sujo.",
          correction: "A resposta é **It's dirty.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The light is broken.",
          transcript: "The light is **broken**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn76S2.mp3"),
          options: ["brown", "brother", "broken"],
          correctAnswer: "broken",
          hint: "Quer dizer quebrado.",
          explanation: "**Broken** = quebrado.",
          correction: "You heard: “The light is **broken**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Receptionist",
          say: "Is everything OK now?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn76S3.mp3"),
          options: ["No, it's OK.", "Yes, much better. Thank you.", "Yes, it's broken."],
          correctAnswer: "Yes, much better. Thank you.",
          hint: "Ela confere se resolveu.",
          explanation: "**Much better** = bem melhor.",
          correction: "The best reply is **“Yes, much better. Thank you.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to call the manager.",
          real: "I'm gonna call the manager.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn76S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn76S4R.mp3"),
          options: [
            "I'm going to call the manager.",
            "I'm going to call the mailman.",
            "I called the manager.",
          ],
          correctAnswer: "I'm going to call the manager.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm going to call the manager.”**",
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
          say: "This isn't what I ordered.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn76S5.mp3"),
          options: [
            "This is what I ordered.",
            "This isn't what I wanted.",
            "This isn't what I ordered.",
          ],
          correctAnswer: "This isn't what I ordered.",
          hint: "Ouça isn't e o último verbo.",
          explanation: "**This isn't what I ordered** = Não foi isso que eu pedi.",
          correction: "You heard: **“This isn't what I ordered.”**",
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
            { who: "Grace", speaker: 0, text: "Excuse me, there's a hair in my soup!" },
            { who: "Waiter", speaker: 1, text: "Oh no! I'm so sorry. I'll bring you a new one." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn76S6.mp3"),
          options: [
            "Grace is ordering soup.",
            "Grace has a problem with her food.",
            "Grace likes the soup.",
          ],
          correctAnswer: "Grace has a problem with her food.",
          hint: "Hair in my soup.",
          explanation: "Isso! Tem um **cabelo na sopa**.",
          correction: "A resposta é **Grace has a problem with her food.**",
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

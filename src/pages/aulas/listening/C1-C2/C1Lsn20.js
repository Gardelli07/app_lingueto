import createLessonScreen from "../../LessonScreen";

// News & radio (C1-C2), aula 5 (Review of the set). Set 4 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o especialista diz sobre a queda das ações?",
          lines: [
            { who: "Anchor", speaker: 0, text: "Should investors be worried about today's drop?" },
            { who: "Analyst", speaker: 1, text: "Not really. Markets overreact to headlines. Long-term fundamentals haven't changed." },
            { who: "Anchor", speaker: 0, text: "So, stay the course?" },
            { who: "Analyst", speaker: 1, text: "Exactly." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn20S1.mp3"),
          options: [
            "Everyone should sell now.",
            "It's an overreaction; fundamentals are fine.",
            "The market will crash tomorrow.",
            "He doesn't know.",
          ],
          correctAnswer: "It's an overreaction; fundamentals are fine.",
          hint: "Overreact e fundamentals haven't changed.",
          explanation: "Isso! Foi uma **reação exagerada**.",
          correction: "A resposta é **It's an overreaction; fundamentals are fine.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Stay the course.",
          transcript: "Stay the **course**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn20S2.mp3"),
          options: ["course", "coarse", "curse"],
          correctAnswer: "course",
          hint: "Stay the course = manter o rumo.",
          explanation: "**Stay the course** = manter a estratégia.",
          correction: "You heard: “Stay the **course**.”",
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
          say: "What's the bottom line?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn20S3.mp3"),
          options: [
            "The bottom is low.",
            "Lines are long.",
            "Don't panic, and don't make sudden moves.",
            "I'm at the bottom.",
          ],
          correctAnswer: "Don't panic, and don't make sudden moves.",
          hint: "Bottom line = conclusão principal.",
          explanation: "Resumir em uma frase é a resposta.",
          correction: "The best reply is **“Don't panic, and don't make sudden moves.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to keep you posted.",
          real: "We're gonna keep ya posted.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn20S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn20S4R.mp3"),
          options: [
            "We're going to keep you posting.",
            "We'll keep you posted.",
            "We're going to keep it posted.",
            "We're going to keep you posted.",
          ],
          correctAnswer: "We're going to keep you posted.",
          reductions: [["going to", "gonna"], ["you", "ya"]],
          hint: "Gonna, ya.",
          explanation: "**Keep you posted** = manter você informado.",
          correction: "You heard: **“We're going to keep you posted.”**",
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
          say: "This just in: the governor has resigned.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn20S5.mp3"),
          options: [
            "This just in: the governor has resigned.",
            "This just in: the governor has designed.",
            "This just in: the governor has re-signed.",
            "Just this in: the governor has resigned.",
          ],
          correctAnswer: "This just in: the governor has resigned.",
          hint: "This just in = notícia de última hora.",
          explanation: "**This just in** = acabou de chegar.",
          correction: "You heard: **“This just in: the governor has resigned.”**",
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
          question: "Que tipo de transmissão é esta?",
          lines: [
            { who: "Host", speaker: 0, text: "It's six fifteen, you're listening to Morning Drive on 98.3." },
            { who: "Co-host", speaker: 1, text: "And we've got tickets to give away after the break!" },
            { who: "Host", speaker: 0, text: "Stay tuned." },
            { who: "Co-host", speaker: 1, text: "Don't touch that dial!" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn20S6.mp3"),
          options: [
            "A TV news bulletin.",
            "A podcast interview.",
            "A phone call.",
            "A morning radio show.",
          ],
          correctAnswer: "A morning radio show.",
          hint: "98.3 e stay tuned.",
          explanation: "Isso! Um **programa de rádio matinal**.",
          correction: "A resposta é **A morning radio show.**",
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

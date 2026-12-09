import createLessonScreen from "../../LessonScreen";

// Business meetings (C1-C2), aula 5 (Review of the set). Set 2 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o CEO sugere ao fim?",
          lines: [
            { who: "CFO", speaker: 0, text: "If we delay the launch, we lose the holiday season. If we rush it, we risk a bad product." },
            { who: "CEO", speaker: 1, text: "What if we do a soft launch in November and the full launch in January?" },
            { who: "CFO", speaker: 0, text: "That could work, actually." },
            { who: "CEO", speaker: 1, text: "Then let's go with that." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn10S1.mp3"),
          options: [
            "Cancel the launch.",
            "Launch everything in November.",
            "A soft launch first, then a full launch.",
            "Wait until next year.",
          ],
          correctAnswer: "A soft launch first, then a full launch.",
          hint: "Ouça What if we.",
          explanation: "Isso! **Soft launch** e depois o lançamento completo.",
          correction: "A resposta é **A soft launch first, then a full launch.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's take this offline.",
          transcript: "Let's take this **offline**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn10S2.mp3"),
          options: ["online", "off", "offline"],
          correctAnswer: "offline",
          hint: "Falar disso fora da reunião.",
          explanation: "**Take this offline** = conversar depois.",
          correction: "You heard: “Let's take this **offline**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "CEO",
          say: "Are we all aligned?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn10S3.mp3"),
          options: [
            "Yes. I'll send a summary after the call.",
            "We're in a line.",
            "Aligned is straight.",
            "No, we're aligned.",
          ],
          correctAnswer: "Yes. I'll send a summary after the call.",
          hint: "Ele confirma o consenso.",
          explanation: "Confirmar e oferecer um resumo é profissional.",
          correction: "The best reply is **“Yes. I'll send a summary after the call.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I don't think we're going to hit the target.",
          real: "I don't think we're gonna hit the target.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn10S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn10S4R.mp3"),
          options: [
            "I don't think we're going to hit the market.",
            "I think we're going to hit the target.",
            "I don't think we'll hit the target.",
            "I don't think we're going to hit the target.",
          ],
          correctAnswer: "I don't think we're going to hit the target.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna = going to.",
          explanation: "**Hit the target** = bater a meta.",
          correction: "You heard: **“I don't think we're going to hit the target.”**",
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
          say: "Let's park that idea for now.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn10S5.mp3"),
          options: [
            "Let's mark that idea for now.",
            "Let's park that idea for now.",
            "Let's park that ID for now.",
            "Let's part that idea for now.",
          ],
          correctAnswer: "Let's park that idea for now.",
          hint: "Park an idea = deixar para depois.",
          explanation: "**Park that idea** = deixar a ideia de lado por enquanto.",
          correction: "You heard: **“Let's park that idea for now.”**",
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
          question: "Qual é a situação?",
          lines: [
            { who: "Sam", speaker: 0, text: "Sorry, I was on mute. Can you repeat the question?" },
            { who: "Manager", speaker: 1, text: "Sure. Do you have the numbers?" },
            { who: "Sam", speaker: 0, text: "Uh, I'll send them right after." },
            { who: "Manager", speaker: 1, text: "OK." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn10S6.mp3"),
          options: [
            "Sam is presenting perfectly.",
            "An online meeting where Sam wasn't prepared.",
            "The manager is on mute.",
            "They're in the office kitchen.",
          ],
          correctAnswer: "An online meeting where Sam wasn't prepared.",
          hint: "On mute e I'll send them right after.",
          explanation: "Isso! **Reunião online**, e o Sam não estava preparado.",
          correction: "A resposta é **An online meeting where Sam wasn't prepared.**",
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

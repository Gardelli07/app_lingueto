import createLessonScreen from "../../LessonScreen";

// Dating (B1-B2), aula 1 (The first date). Set 7 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como eles se conheceram?",
          lines: [
            { who: "Jess", speaker: 0, text: "So, this is a little weird. We met on an app." },
            { who: "Ryan", speaker: 1, text: "I know! But your profile was funny." },
            { who: "Jess", speaker: 0, text: "Thanks. Yours was... interesting." },
            { who: "Ryan", speaker: 1, text: "Interesting good or interesting bad?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn31S1.mp3"),
          options: ["At work.", "At a party.", "On a dating app."],
          correctAnswer: "On a dating app.",
          hint: "Ouça we met on.",
          explanation: "Isso! Num **aplicativo**.",
          correction: "A resposta é **On a dating app.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "So, what do you do for fun?",
          transcript: "So, what do you do for **fun**?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn31S2.mp3"),
          options: ["fan", "fun", "phone"],
          correctAnswer: "fun",
          hint: "É uma pergunta sobre hobbies.",
          explanation: "**For fun** = para se divertir.",
          correction: "You heard: “So, what do you do for **fun**?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Ryan",
          say: "Have you been here before?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn31S3.mp3"),
          options: ["No, first time. It's lovely.", "Yes, I'm here.", "Before is after."],
          correctAnswer: "No, first time. It's lovely.",
          hint: "Ele pergunta se você já veio.",
          explanation: "**First time. It's lovely** é simpático.",
          correction: "The best reply is **“No, first time. It's lovely.”**",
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
          question: "Onde eles estão?",
          lines: [
            { who: "Waiter", speaker: 0, text: "Are you two ready to order?" },
            { who: "Jess", speaker: 1, text: "Could we have a few more minutes? We're still talking." },
            { who: "Waiter", speaker: 0, text: "Of course. Take your time." },
            { who: "Jess", speaker: 1, text: "Thanks!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn31S4.mp3"),
          options: ["At a business lunch.", "At a family dinner.", "At a restaurant on a date."],
          correctAnswer: "At a restaurant on a date.",
          hint: "Pedido e restaurante, e é o encontro deles.",
          explanation: "Exato! Num **restaurante, no encontro**.",
          correction: "A resposta é **At a restaurant on a date.**",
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
          say: "I had a really good time.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn31S5.mp3"),
          options: [
            "I had a really bad time.",
            "I had a really good time.",
            "I have a really good time.",
          ],
          correctAnswer: "I had a really good time.",
          hint: "Ouça o tempo verbal e o adjetivo.",
          explanation: "**Had a really good time** = me diverti muito.",
          correction: "You heard: **“I had a really good time.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to do this again?",
          real: "D'ya wanna do this again?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn31S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn31S6R.mp3"),
          options: [
            "Do you want to do this again?",
            "Do you want to do this now?",
            "Did you want to do this again?",
          ],
          correctAnswer: "Do you want to do this again?",
          reductions: [["do you", "d'ya"], ["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "Muito bem! **Do this again** = repetir.",
          correction: "You heard: **“Do you want to do this again?”**",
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

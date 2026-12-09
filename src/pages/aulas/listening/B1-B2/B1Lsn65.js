import createLessonScreen from "../../LessonScreen";

// Restaurants & complaints (B1-B2), aula 5 (Review of the set). Set 13 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a alergia do Tom?",
          lines: [
            { who: "Waiter", speaker: 0, text: "Any allergies I should know about?" },
            { who: "Tom", speaker: 1, text: "Yes, I'm allergic to nuts." },
            { who: "Waiter", speaker: 0, text: "I'll tell the chef." },
            { who: "Tom", speaker: 1, text: "Thank you." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn65S1.mp3"),
          options: ["Milk.", "Nuts.", "Fish."],
          correctAnswer: "Nuts.",
          hint: "Ouça allergic to.",
          explanation: "Isso! **Nuts** = castanhas, nozes.",
          correction: "A resposta é **Nuts.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Could we see the dessert menu?",
          transcript: "Could we see the **dessert** menu?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn65S2.mp3"),
          options: ["dessert", "desert", "desk"],
          correctAnswer: "dessert",
          hint: "É o cardápio de sobremesas.",
          explanation: "**Dessert menu** = cardápio de sobremesas.",
          correction: "You heard: “Could we see the **dessert** menu?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waiter",
          say: "How was everything?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn65S3.mp3"),
          options: [
            "Everything is a word.",
            "It was.",
            "Delicious, thanks. Compliments to the chef!",
          ],
          correctAnswer: "Delicious, thanks. Compliments to the chef!",
          hint: "Ele pergunta sobre a refeição.",
          explanation: "**Compliments to the chef** = parabéns ao chef.",
          correction: "The best reply is **“Delicious, thanks. Compliments to the chef!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Can I get a box for this?",
          real: "C'n I get a box for this?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn65S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn65S4R.mp3"),
          options: [
            "Can I get a bag for this?",
            "Can I get a box for this?",
            "Can I get a box for that?",
          ],
          correctAnswer: "Can I get a box for this?",
          reductions: [["Can I", "C'n I"]],
          hint: "Can I vira c'n I na fala rápida.",
          explanation: "**Get a box** = pedir uma embalagem para levar.",
          correction: "You heard: **“Can I get a box for this?”**",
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
          say: "We're fully booked tonight.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn65S5.mp3"),
          options: [
            "We're fully booked tonight.",
            "We're fully cooked tonight.",
            "We're fully booked tomorrow.",
          ],
          correctAnswer: "We're fully booked tonight.",
          hint: "Fully booked = lotado.",
          explanation: "**Fully booked** = lotado.",
          correction: "You heard: **“We're fully booked tonight.”**",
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
            { who: "Chloe", speaker: 0, text: "Excuse me, I think there's a mistake on the bill. We didn't order wine." },
            { who: "Waiter", speaker: 1, text: "Let me check... You're right. I'm sorry." },
            { who: "Chloe", speaker: 0, text: "No problem." },
            { who: "Waiter", speaker: 1, text: "Here's the corrected bill." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn65S6.mp3"),
          options: [
            "They want to order wine.",
            "The food is cold.",
            "There's a mistake on the bill.",
          ],
          correctAnswer: "There's a mistake on the bill.",
          hint: "Mistake on the bill.",
          explanation: "Isso! **Erro na conta**.",
          correction: "A resposta é **There's a mistake on the bill.**",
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

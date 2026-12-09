import createLessonScreen from "../../LessonScreen";

// Idioms in context (C1-C2), aula 5 (Review of the set). Set 7 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que aconteceu com o projeto?",
          lines: [
            { who: "Theo", speaker: 0, text: "So the project's dead?" },
            { who: "Margot", speaker: 1, text: "Not dead. Just on the back burner until next quarter." },
            { who: "Theo", speaker: 0, text: "So there's still hope." },
            { who: "Margot", speaker: 1, text: "A sliver." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn35S1.mp3"),
          options: [
            "It's been canceled forever.",
            "It's been postponed.",
            "It's finished.",
            "It's the top priority.",
          ],
          correctAnswer: "It's been postponed.",
          hint: "On the back burner = em espera.",
          explanation: "Isso! Foi **adiado**.",
          correction: "A resposta é **It's been postponed.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's touch base next week.",
          transcript: "Let's touch **base** next week.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn35S2.mp3"),
          options: ["base", "bass", "vase"],
          correctAnswer: "base",
          hint: "Touch base = conversar brevemente.",
          explanation: "**Touch base** = alinhar.",
          correction: "You heard: “Let's touch **base** next week.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Theo",
          say: "The ball's in your court now.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn35S3.mp3"),
          options: [
            "Where's the ball?",
            "I don't play tennis.",
            "The court is closed.",
            "Fair. I'll get back to you by Friday.",
          ],
          correctAnswer: "Fair. I'll get back to you by Friday.",
          hint: "A decisão é sua agora.",
          explanation: "Assumir com um prazo é profissional.",
          correction: "The best reply is **“Fair. I'll get back to you by Friday.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're barking up the wrong tree.",
          real: "You're barkin' up the wrong tree.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn35S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn35S4R.mp3"),
          options: [
            "You're parking up the wrong tree.",
            "You barked up the wrong tree.",
            "You're barking up the wrong tree.",
            "You're barking at the wrong tree.",
          ],
          correctAnswer: "You're barking up the wrong tree.",
          reductions: [["barking", "barkin'"]],
          hint: "Barkin'.",
          explanation: "**Barking up the wrong tree** = procurando no lugar errado.",
          correction: "You heard: **“You're barking up the wrong tree.”**",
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
          say: "Don't let the cat out of the bag.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn35S5.mp3"),
          options: [
            "Don't let the cat out of the bag.",
            "Don't let the cat out of the back.",
            "Don't let the cap out of the bag.",
            "Don't put the cat in the bag.",
          ],
          correctAnswer: "Don't let the cat out of the bag.",
          hint: "Let the cat out = revelar segredo.",
          explanation: "**Let the cat out of the bag** = contar o segredo.",
          correction: "You heard: **“Don't let the cat out of the bag.”**",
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
            { who: "Margot", speaker: 0, text: "Surprise! Happy fortieth!" },
            { who: "Theo", speaker: 1, text: "Oh, you guys! Who let the cat out of the bag? I knew something was up!" },
            { who: "Margot", speaker: 0, text: "Nobody! You're just paranoid." },
            { who: "Theo", speaker: 1, text: "Fair enough." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn35S6.mp3"),
          options: [
            "A surprise birthday party.",
            "A business meeting.",
            "A lost cat.",
            "A farewell party.",
          ],
          correctAnswer: "A surprise birthday party.",
          hint: "Surprise e happy fortieth.",
          explanation: "Isso! Uma **festa surpresa de 40 anos**.",
          correction: "A resposta é **A surprise birthday party.**",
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

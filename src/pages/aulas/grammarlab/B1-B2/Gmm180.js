import createLessonScreen from "../../LessonScreen";

// Future forms (B1-B2), aula 2 (Going to): planos e previsões com evidência.
// Set 10 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**be going to + verbo**: plano já decidido (I'm going to study medicine) e previsão com evidência (Look at the clouds! It's going to rain).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Look at those clouds! It's ",
          after: " rain.",
          options: ["will", "going to", "goes to"],
          correctAnswer: "going to",
          hint: HINT,
          explanation: "Isso aí! Evidência → going to.",
          correction: "Quase! Evidência → **going to**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm ",
          after: " to study medicine next year.",
          options: ["will", "go", "going"],
          correctAnswer: "going",
          hint: HINT,
          explanation: "Isso aí! Plano → I'm going to.",
          correction: "Quase! Plano → I'm **going** to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We are going to ",
          after: " (buy) a new car.",
          answer: "buy",
          hint: HINT,
          explanation: "Isso! going to + verbo: buy.",
          correction: "A resposta é **buy**. going to + verbo: buy.",
        },
      ],
    },
  },
  {
    component: "Exercise26",
    activity: {
      questions: [
        {
          pairs: [
            ["I'm going to travel.", "Vou viajar (plano)."],
            ["She's going to fall!", "Ela vai cair! (evidência)"],
            ["We aren't going to stay.", "Não vamos ficar."],
            ["Are you going to come?", "Você vai vir?"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Frases com going to.",
          correction: "Esse par não combina. I'm going to travel. = Vou viajar (plano). · She's going to fall! = Ela vai cair! (evidência) · We aren't going to stay. = Não vamos ficar. · Are you going to come? = Você vai vir?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Be careful! You're going to drop it!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm180S5.mp3"),
          options: [
            "Be careful! You're going to drop it!",
            "Be careful! You're going to break it!",
            "Be careful! You'll drop it later!",
          ],
          correctAnswer: "Be careful! You're going to drop it!",
          hint: "Escute drop ou break.",
          explanation: "Ótimo ouvido! “Be careful! You're going to drop it!”",
          correction: "A frase é **Be careful! You're going to drop it!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela vai começar um curso novo.",
          answer: ["She's", "going", "to", "start", "a", "new", "course"],
          bank: [
            "She's",
            "going",
            "to",
            "start",
            "a",
            "new",
            "course",
            "will",
            "starts",
          ],
          hint: HINT,
          explanation: "Perfeito! “She's going to start a new course.” Plano → going to.",
          correction: "O certo é **She's going to start a new course.** Plano → going to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "They ",
          after: " going to get married in June.",
          options: ["will", "is", "are"],
          correctAnswer: "are",
          hint: HINT,
          explanation: "Isso aí! They are going to.",
          correction: "Quase! They **are** going to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'm not going ",
          after: " (to) watch that film.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! going to + verbo.",
          correction: "A resposta é **to**. going to + verbo.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "What are you going to do this weekend?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm180S9.mp3"),
          options: [
            "What are you going to do this weekend?",
            "What are you doing this weekend?",
            "What are you going to do next weekend?",
          ],
          correctAnswer: "What are you going to do this weekend?",
          hint: "Escute going to do e this / next weekend.",
          explanation: "Ótimo ouvido! “What are you going to do this weekend?”",
          correction: "A frase é **What are you going to do this weekend?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The team is losing 4–0. They ",
          after: " lose the game.",
          options: ["will be", "are going to", "go to"],
          correctAnswer: "are going to",
          hint: HINT,
          explanation: "Isso aí! Evidência (4–0) → are going to. Lição completa! 🎉",
          correction: "Quase! Evidência (4–0) → **are going to**.",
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
  storageKey: "@curso_progress_grammar_lab_A0-A1",
  nextRouteName: "GrammarLab",
  screenName: "GrammarLabA0A1LessonScreen",
});

import createLessonScreen from "../../LessonScreen";

// Past perfect (B1-B2), aula 2 (Before another past action): o que aconteceu antes.
// Set 8 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Duas ações no passado**: a que aconteceu antes → past perfect (had + particípio). A outra → past simple.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When I got there, she ",
          after: ".",
          options: ["leaves", "had left", "has left"],
          correctAnswer: "had left",
          hint: HINT,
          explanation: "Isso aí! Ela saiu antes de eu chegar → had left.",
          correction: "Quase! Ela saiu antes de eu chegar → **had left**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " the email before I realized the mistake.",
          options: ["had sent", "have sent", "send"],
          correctAnswer: "had sent",
          hint: HINT,
          explanation: "Isso aí! Enviou antes de perceber → had sent.",
          correction: "Quase! Enviou antes de perceber → **had sent**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He was nervous because he had never ",
          after: " (fly) before.",
          answer: "flown",
          hint: HINT,
          explanation: "Isso! fly → flew → flown.",
          correction: "A resposta é **flown**. fly → flew → flown.",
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
            ["I arrived.", "segunda ação"],
            ["She had left.", "primeira ação"],
            ["I had studied.", "antes da prova"],
            ["I took the exam.", "depois de estudar"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then when it happened.",
          hint: HINT,
          explanation: "Mandou bem! Past perfect = o que veio primeiro.",
          correction: "Esse par não combina. I arrived. = segunda ação · She had left. = primeira ação · I had studied. = antes da prova · I took the exam. = depois de estudar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She was happy because she had passed the test.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm167S5.mp3"),
          options: [
            "She was happy because she has passed the test.",
            "She was sad because she had failed the test.",
            "She was happy because she had passed the test.",
          ],
          correctAnswer: "She was happy because she had passed the test.",
          hint: "Escute happy / sad e had passed / had failed.",
          explanation: "Ótimo ouvido! “She was happy because she had passed the test.”",
          correction: "A frase é **She was happy because she had passed the test.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Quando chegamos, o filme já tinha começado.",
          answer: [
            "When",
            "we",
            "arrived,",
            "the",
            "film",
            "had",
            "already",
            "started",
          ],
          bank: [
            "When",
            "we",
            "arrived,",
            "the",
            "film",
            "had",
            "already",
            "started",
            "has",
            "start",
          ],
          hint: HINT,
          explanation: "Perfeito! “When we arrived, the film had already started.” O filme começou antes.",
          correction: "O certo é **When we arrived, the film had already started.** O filme começou antes.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I didn't recognize him because he ",
          after: " a beard.",
          options: ["has grown", "grows", "had grown"],
          correctAnswer: "had grown",
          hint: HINT,
          explanation: "Isso aí! A barba cresceu antes → had grown.",
          correction: "Quase! A barba cresceu antes → **had grown**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She couldn't pay because she had ",
          after: " (lose) her wallet.",
          answer: "lost",
          hint: HINT,
          explanation: "Isso! lose → lost → lost.",
          correction: "A resposta é **lost**. lose → lost → lost.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We had finished dinner when the guests arrived.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm167S9.mp3"),
          options: [
            "We had started dinner when the guests arrived.",
            "We had finished dinner when the guests arrived.",
            "We finished dinner when the guests left.",
          ],
          correctAnswer: "We had finished dinner when the guests arrived.",
          hint: "Escute finished ou started, e arrived ou left.",
          explanation: "Ótimo ouvido! “We had finished dinner when the guests arrived.”",
          correction: "A frase é **We had finished dinner when the guests arrived.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The room was clean because someone ",
          after: " it.",
          options: ["had cleaned", "cleans", "has cleaned"],
          correctAnswer: "had cleaned",
          hint: HINT,
          explanation: "Isso aí! Alguém limpou antes → had cleaned. Lição completa! 🎉",
          correction: "Quase! Alguém limpou antes → **had cleaned**.",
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

import createLessonScreen from "../../LessonScreen";

// Past perfect (B1-B2), aula 7 (Review): Revisão do Set 8: past perfect.
// Set 8 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Negativa**: hadn't + particípio. Pergunta: Had + sujeito + particípio? Resposta: Yes, I had. / No, I hadn't.";
const HINT_2 =
  "By the time + past simple, … had + particípio. already / never … before combinam com o past perfect.";
const HINT_3 =
  "**had been + -ing**: duração de uma ação antes de outro momento no passado. She was tired because she had been running.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When I arrived, the party ",
          after: ".",
          options: ["had finished", "has finished", "finishes"],
          correctAnswer: "had finished",
          hint: "**Duas ações no passado**: a que aconteceu antes → past perfect (had + particípio). A outra → past simple.",
          explanation: "Isso aí! A festa acabou antes → had finished.",
          correction: "Quase! A festa acabou antes → **had finished**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " you ever tried it before?",
          options: ["Did", "Was", "Had"],
          correctAnswer: "Had",
          hint: HINT,
          explanation: "Isso aí! Had you ever…?",
          correction: "Quase! **Had** you ever…?",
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
            ["had left", "tinha saído"],
            ["hadn't seen", "não tinha visto"],
            ["had been waiting", "estava esperando (até então)"],
            ["by the time", "quando / até o momento"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT_2,
          explanation: "Mandou bem! Revisão do set.",
          correction: "Esse par não combina. had left = tinha saído · hadn't seen = não tinha visto · had been waiting = estava esperando (até então) · by the time = quando / até o momento.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She hadn't ",
          after: " (sleep) well, so she was tired.",
          answer: "slept",
          hint: HINT,
          explanation: "Isso! sleep → slept → slept.",
          correction: "A resposta é **slept**. sleep → slept → slept.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By the time we got there, they had eaten everything.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm172S5.mp3"),
          options: [
            "By the time we got there, they ate everything.",
            "By the time we got there, they had eaten everything.",
            "By the time we got home, they had eaten everything.",
          ],
          correctAnswer: "By the time we got there, they had eaten everything.",
          hint: "Escute had eaten e there ou home.",
          explanation: "Ótimo ouvido! “By the time we got there, they had eaten everything.”",
          correction: "A frase é **By the time we got there, they had eaten everything.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu nunca tinha visto aquilo antes.",
          answer: ["I", "had", "never", "seen", "that", "before"],
          bank: ["I", "had", "never", "seen", "that", "before", "saw", "have"],
          hint: HINT_2,
          explanation: "Perfeito! “I had never seen that before.” never … before.",
          correction: "O certo é **I had never seen that before.** never … before.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I got up, ",
          after: " a coffee and left.",
          options: ["had made", "make", "made"],
          correctAnswer: "made",
          hint: "Uma ação depois da outra → past simple + past simple (When she arrived, I left). Uma ação antes da outra → past perfect (When she arrived, I had left).",
          explanation: "Isso aí! Sequência → made.",
          correction: "Quase! Sequência → **made**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We had been ",
          after: " (drive) for hours when the car broke down.",
          answer: "driving",
          hint: HINT_3,
          explanation: "Isso! had been + driving.",
          correction: "A resposta é **driving**. had been + driving.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He realized he had forgotten his passport.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm172S9.mp3"),
          options: [
            "He realized he had forgotten his passport.",
            "He realized he has forgotten his passport.",
            "He realized he had forgotten his password.",
          ],
          correctAnswer: "He realized he had forgotten his passport.",
          hint: "Escute had ou has, e passport ou password.",
          explanation: "Ótimo ouvido! “He realized he had forgotten his passport.”",
          correction: "A frase é **He realized he had forgotten his passport.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The streets were wet because it ",
          after: " all night.",
          options: ["has rained", "had been raining", "rains"],
          correctAnswer: "had been raining",
          hint: HINT_3,
          explanation: "Isso aí! Duração antes → had been raining. Set 8 completo! 🎉",
          correction: "Quase! Duração antes → **had been raining**.",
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

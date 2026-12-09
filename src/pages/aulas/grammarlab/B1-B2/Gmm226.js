import createLessonScreen from "../../LessonScreen";

// SET 17 (B1-B2), aula 1 (Form): if + past simple, would + verbo.
// Set 17 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Second conditional**: if + passado simples, would + verbo — situação imaginária: If I had more time, I would travel. 'd = would.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " more time, I would travel.",
          options: ["have", "would have", "had"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Depois do if → passado: had.",
          correction: "Quase! Depois do if → passado: **had**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If she lived near here, she ",
          after: " visit us more.",
          options: ["will", "would", "is"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! Resultado → would visit.",
          correction: "Quase! Resultado → **would** visit.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I knew the answer, I ",
          after: " (tell) you.",
          answer: "would tell",
          instruction: "Type the missing word. Use would.",
          hint: HINT,
          explanation: "Isso! would tell.",
          correction: "A resposta é **would tell**. would tell.",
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
            ["If I had a car,", "I'd drive to work."],
            ["If he spoke English,", "he'd get a better job."],
            ["If we lived in Florida,", "we'd go to the beach every day."],
            ["If they were here,", "they'd help us."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Second conditional.",
          correction: "Esse par não combina. If I had a car, = I'd drive to work. · If he spoke English, = he'd get a better job. · If we lived in Florida, = we'd go to the beach every day. · If they were here, = they'd help us..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had more money, I'd buy a new phone.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm226S5.mp3"),
          options: [
            "If I have more money, I'll buy a new phone.",
            "If I had more money, I'd buy a new phone.",
            "If I had more money, I'd buy a new laptop.",
          ],
          correctAnswer: "If I had more money, I'd buy a new phone.",
          hint: "Escute had/I'd × have/I'll e phone / laptop.",
          explanation: "Ótimo ouvido! “If I had more money, I'd buy a new phone.”",
          correction: "A frase é **If I had more money, I'd buy a new phone.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu soubesse, eu te contaria.",
          answer: ["If", "I", "knew,", "I", "would", "tell", "you"],
          bank: ["If", "I", "knew,", "I", "would", "tell", "you", "will", "know"],
          hint: HINT,
          explanation: "Perfeito! “If I knew, I would tell you.” if + passado, would.",
          correction: "O certo é **If I knew, I would tell you.** if + passado, would.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you ",
          after: " harder, you would pass.",
          options: ["study", "would study", "studied"],
          correctAnswer: "studied",
          hint: HINT,
          explanation: "Isso aí! Depois do if → studied.",
          correction: "Quase! Depois do if → **studied**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If it ",
          after: " (be) warmer, we would swim. (passado)",
          answer: "was",
          hint: HINT,
          explanation: "Isso! if + was (ou were).",
          correction: "A resposta é **was**. if + was (ou were).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We would come if we didn't have to work.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm226S9.mp3"),
          options: [
            "We would come if we didn't have to work.",
            "We will come if we don't have to work.",
            "We would come if we didn't have to study.",
          ],
          correctAnswer: "We would come if we didn't have to work.",
          hint: "Escute would / will e work / study.",
          explanation: "Ótimo ouvido! “We would come if we didn't have to work.”",
          correction: "A frase é **We would come if we didn't have to work.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If they ",
          after: " the way, they wouldn't need a map.",
          options: ["know", "will know", "knew"],
          correctAnswer: "knew",
          hint: HINT,
          explanation: "Isso aí! Depois do if → knew. Lição completa! 🎉",
          correction: "Quase! Depois do if → **knew**.",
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

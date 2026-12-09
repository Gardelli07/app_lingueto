import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 6 (Conditionals & wishes): Sets 16–19.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Zero**: if + presente, presente · First: if + presente, will · Second: if + passado, would · Third: if + had + part., would have + part. · wish + passado / past perfect / would.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If it rains, we ",
          after: " at home.",
          options: ["would stay", "stayed", "'ll stay"],
          correctAnswer: "'ll stay",
          hint: HINT,
          explanation: "Isso aí! First → 'll stay.",
          correction: "Quase! First → **'ll stay**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " rich, I'd buy a boat.",
          options: ["were", "am", "had been"],
          correctAnswer: "were",
          hint: HINT,
          explanation: "Isso aí! Second → were.",
          correction: "Quase! Second → **were**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I had known, I would have ",
          after: " (come).",
          answer: "come",
          hint: HINT,
          explanation: "Isso! Third → would have come.",
          correction: "A resposta é **come**. Third → would have come.",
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
            ["If you heat ice, it melts.", "zero"],
            ["If it rains, I'll stay.", "first"],
            ["If I won, I'd travel.", "second"],
            ["If I'd known, I'd have come.", "third"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its conditional type.",
          hint: HINT,
          explanation: "Mandou bem! Condicionais.",
          correction: "Esse par não combina. If you heat ice, it melts. = zero · If it rains, I'll stay. = first · If I won, I'd travel. = second · If I'd known, I'd have come. = third.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I wish I had more free time.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm346S5.mp3"),
          options: [
            "I wish I had had more free time.",
            "I wish I had more free time.",
            "I wish I had more money.",
          ],
          correctAnswer: "I wish I had more free time.",
          hint: "Escute had / had had e free time / money.",
          explanation: "Ótimo ouvido! “I wish I had more free time.”",
          correction: "A frase é **I wish I had more free time.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu fosse você, eu aceitaria.",
          answer: ["If", "I", "were", "you,", "I", "would", "accept"],
          bank: ["If", "I", "were", "you,", "I", "would", "accept", "was", "will"],
          hint: HINT,
          explanation: "Perfeito! “If I were you, I would accept.” If I were you…",
          correction: "O certo é **If I were you, I would accept.** If I were you…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish I ",
          after: " that. Now she's upset.",
          options: ["didn't say", "wouldn't say", "hadn't said"],
          correctAnswer: "hadn't said",
          hint: HINT,
          explanation: "Isso aí! Passado → hadn't said.",
          correction: "Quase! Passado → **hadn't said**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You won't pass ",
          after: " you study. (a não ser que)",
          answer: "unless",
          hint: HINT,
          explanation: "Isso! unless.",
          correction: "A resposta é **unless**. unless.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had studied medicine, I would be a doctor now.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm346S9.mp3"),
          options: [
            "If I had studied law, I would be a lawyer now.",
            "If I studied medicine, I would be a doctor.",
            "If I had studied medicine, I would be a doctor now.",
          ],
          correctAnswer: "If I had studied medicine, I would be a doctor now.",
          hint: "Escute com atenção.",
          explanation: "Ótimo ouvido! “If I had studied medicine, I would be a doctor now.”",
          correction: "A frase é **If I had studied medicine, I would be a doctor now.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish you ",
          after: " stop making noise!",
          options: ["would", "will", "had"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! Reclamação → would. Lição completa! 🎉",
          correction: "Quase! Reclamação → **would**.",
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

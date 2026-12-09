import createLessonScreen from "../../LessonScreen";

// SET 19 (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 19 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Mixed (passado → presente)**: if + had + particípio, would + verbo (now) — uma mudança no passado mudaria o presente: If I had studied medicine, I would be a doctor now.";
const HINT_2 =
  "**If only = mesma gramática de wish, mais forte/emocional**: If only I had more money! (presente) · If only I had listened! (passado)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I had saved more, I ",
          after: " a house now.",
          options: ["would have had", "will have", "would have"],
          correctAnswer: "would have",
          hint: HINT,
          explanation: "Isso aí! Agora → would have.",
          correction: "Quase! Agora → **would have**.",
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
          after: " the answer. (agora)",
          options: ["knew", "had known", "would know"],
          correctAnswer: "knew",
          hint: "I wish + passado simples = queria que o presente fosse diferente: I wish I had more free time. (Não tenho.) Com be: I wish I were…",
          explanation: "Isso aí! Presente → knew.",
          correction: "Quase! Presente → **knew**.",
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
          after: " so much last night.",
          options: ["hadn't drunk", "didn't drink", "wouldn't drink"],
          correctAnswer: "hadn't drunk",
          hint: "**I wish + had + particípio = arrependimento sobre o passado**: I wish I hadn't said that. (Mas eu disse.)",
          explanation: "Isso aí! Passado → hadn't drunk.",
          correction: "Quase! Passado → **hadn't drunk**.",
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
            ["I wish I had…", "presente"],
            ["I wish I had had…", "passado"],
            ["I wish you would…", "reclamação"],
            ["If only…", "mais forte"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a structure, then what it expresses.",
          hint: HINT_2,
          explanation: "Mandou bem! Revisão de wish.",
          correction: "Esse par não combina. I wish I had… = presente · I wish I had had… = passado · I wish you would… = reclamação · If only… = mais forte.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I wish you would call your mother more often.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm245S5.mp3"),
          options: [
            "I wish you called your mother more often.",
            "I wish you would call your mother more often.",
            "I wish you would call your father more often.",
          ],
          correctAnswer: "I wish you would call your mother more often.",
          hint: "Escute would call / called e mother / father.",
          explanation: "Ótimo ouvido! “I wish you would call your mother more often.”",
          correction: "A frase é **I wish you would call your mother more often.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " (be) more confident, I would have asked her out.",
          answer: "were",
          hint: "**Mixed (presente → passado)**: if + passado simples, would have + particípio — uma característica permanente que mudaria o passado: If I were braver, I would have said something.",
          explanation: "Isso! Característica → were.",
          correction: "A resposta é **were**. Característica → were.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ah, se eu tivesse ouvido!",
          answer: ["If", "only", "I", "had", "listened"],
          bank: ["If", "only", "I", "had", "listened", "listen", "would"],
          hint: HINT_2,
          explanation: "Perfeito! “If only I had listened!” If only + had + part.",
          correction: "O certo é **If only I had listened!** If only + had + part.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If she had taken the medicine, she ",
          after: " better now.",
          options: ["would have felt", "feels", "would feel"],
          correctAnswer: "would feel",
          hint: HINT,
          explanation: "Isso aí! Agora → would feel.",
          correction: "Quase! Agora → **would feel**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I wish I hadn't sold my old guitar.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm245S9.mp3"),
          options: [
            "I wish I hadn't sold my old car.",
            "I wish I hadn't sold my old guitar.",
            "I wish I didn't sell my old guitar.",
          ],
          correctAnswer: "I wish I hadn't sold my old guitar.",
          hint: "Escute guitar / car e o tempo.",
          explanation: "Ótimo ouvido! “I wish I hadn't sold my old guitar.”",
          correction: "A frase é **I wish I hadn't sold my old guitar.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I wish my sister ",
          after: " (would) stop borrowing my clothes.",
          answer: "would",
          instruction: "Type the auxiliary verb.",
          hint: "I wish + pessoa + would + verbo = reclamação, quero que outra pessoa mude: I wish you would stop talking. Não use 'I wish I would'.",
          explanation: "Isso! would. Set 19 completo! 🎉",
          correction: "A resposta é **would**. would.",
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

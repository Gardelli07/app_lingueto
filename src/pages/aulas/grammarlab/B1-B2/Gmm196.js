import createLessonScreen from "../../LessonScreen";

// Ability & permission (B1-B2), aula 5 (Permission: can, could, may): pedir e dar permissão.
// Set 12 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pedir permissão**: Can I…? (informal) · Could I…? (educado) · May I…? (formal). Responder: Yes, of course. / Sorry, you can't.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " I use your phone, please?",
          options: ["Do", "Am", "Could"],
          correctAnswer: "Could",
          hint: HINT,
          explanation: "Isso aí! Pedido educado → Could I…?",
          correction: "Quase! Pedido educado → **Could** I…?",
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
          after: " I come in? – Yes, of course.",
          options: ["May", "Must", "Will"],
          correctAnswer: "May",
          hint: HINT,
          explanation: "Isso aí! Formal → May I…?",
          correction: "Quase! Formal → **May** I…?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Can I ",
          after: " (open) the window? – Sure.",
          answer: "open",
          hint: HINT,
          explanation: "Isso! Can I + open…?",
          correction: "A resposta é **open**. Can I + open…?",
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
            ["Can I…?", "informal"],
            ["Could I…?", "educado"],
            ["May I…?", "formal"],
            ["Of course.", "resposta positiva"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a phrase, then its style.",
          hint: HINT,
          explanation: "Mandou bem! Pedir permissão.",
          correction: "Esse par não combina. Can I…? = informal · Could I…? = educado · May I…? = formal · Of course. = resposta positiva.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Could I ask you a question?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm196S5.mp3"),
          options: [
            "Can I ask you a question?",
            "Could I ask you a question?",
            "Could I ask you a favor?",
          ],
          correctAnswer: "Could I ask you a question?",
          hint: "Escute Could / Can e question / favor.",
          explanation: "Ótimo ouvido! “Could I ask you a question?”",
          correction: "A frase é **Could I ask you a question?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Posso sentar aqui?",
          answer: ["Can", "I", "sit", "here"],
          bank: ["Can", "I", "sit", "here", "sits", "am"],
          hint: HINT,
          explanation: "Perfeito! “Can I sit here?” Can I + verbo?",
          correction: "O certo é **Can I sit here?** Can I + verbo?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Sorry, you ",
          after: " park here. It's private.",
          options: ["don't can", "can't", "mayn't"],
          correctAnswer: "can't",
          hint: HINT,
          explanation: "Isso aí! Recusar → you can't.",
          correction: "Quase! Recusar → you **can't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "May I ",
          after: " (see) your passport, please?",
          answer: "see",
          hint: HINT,
          explanation: "Isso! May I + see…?",
          correction: "A resposta é **see**. May I + see…?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "May I have the bill, please?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm196S9.mp3"),
          options: [
            "May I have the menu, please?",
            "Can I pay the bill, please?",
            "May I have the bill, please?",
          ],
          correctAnswer: "May I have the bill, please?",
          hint: "Escute May I have e bill / menu.",
          explanation: "Ótimo ouvido! “May I have the bill, please?”",
          correction: "A frase é **May I have the bill, please?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Could I borrow your pen? – Yes, ",
          after: ".",
          options: ["of course", "you could", "I could"],
          correctAnswer: "of course",
          hint: HINT,
          explanation: "Isso aí! Resposta educada → of course (não “you could”). Lição completa! 🎉",
          correction: "Quase! Resposta educada → **of course** (não “you could”).",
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

import createLessonScreen from "../../LessonScreen";

// Ability & permission (B1-B2), aula 7 (Review): Revisão do Set 12.
// Set 12 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**be able to + verbo**: para os tempos que can não tem (futuro, present perfect, infinitivo): I'll be able to, I've been able to, I'd like to be able to.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " drive, but I don't have a car.",
          options: ["could to", "can", "am able"],
          correctAnswer: "can",
          hint: "**can / can't + verbo (sem to, sem -s)**: habilidade no presente. She can speak three languages.",
          explanation: "Isso aí! Habilidade → can.",
          correction: "Quase! Habilidade → **can**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When I was ten, I ",
          after: " play the piano.",
          options: ["can", "managed", "could"],
          correctAnswer: "could",
          hint: "**could / couldn't + verbo**: habilidade geral no passado. I could swim when I was five.",
          explanation: "Isso aí! Habilidade no passado → could.",
          correction: "Quase! Habilidade no passado → **could**.",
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
            ["can", "sei / consigo"],
            ["could", "sabia / conseguia"],
            ["managed to", "consegui (com esforço)"],
            ["be allowed to", "ter permissão"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Revisão do set.",
          correction: "Esse par não combina. can = sei / consigo · could = sabia / conseguia · managed to = consegui (com esforço) · be allowed to = ter permissão.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'll be able ",
          after: " (to) visit you next month.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! be able to.",
          correction: "A resposta é **to**. be able to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We managed to finish on time.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm198S5.mp3"),
          options: [
            "We managed to finish on time.",
            "We didn't manage to finish on time.",
            "We managed to arrive on time.",
          ],
          correctAnswer: "We managed to finish on time.",
          hint: "Escute managed / didn't manage e finish / arrive.",
          explanation: "Ótimo ouvido! “We managed to finish on time.”",
          correction: "A frase é **We managed to finish on time.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Posso usar o banheiro?",
          answer: ["Could", "I", "use", "the", "bathroom"],
          bank: ["Could", "I", "use", "the", "bathroom", "using", "do"],
          hint: "**Pedir permissão**: Can I…? (informal) · Could I…? (educado) · May I…? (formal). Responder: Yes, of course. / Sorry, you can't.",
          explanation: "Perfeito! “Could I use the bathroom?” Pedido educado.",
          correction: "O certo é **Could I use the bathroom?** Pedido educado.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " allowed to use your phone in class.",
          options: ["aren't", "can't", "don't"],
          correctAnswer: "aren't",
          hint: "**be allowed to = ter permissão (regras)**: You're not allowed to smoke here. Passado: was / were allowed to.",
          explanation: "Isso aí! aren't allowed to.",
          correction: "Quase! **aren't** allowed to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She hasn't been ",
          after: " (able) to find a job yet.",
          answer: "able",
          hint: HINT,
          explanation: "Isso! hasn't been able to.",
          correction: "A resposta é **able**. hasn't been able to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Sorry, I couldn't hear you.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm198S9.mp3"),
          options: [
            "Sorry, I can't hear you.",
            "Sorry, I couldn't see you.",
            "Sorry, I couldn't hear you.",
          ],
          correctAnswer: "Sorry, I couldn't hear you.",
          hint: "Escute couldn't / can't e hear / see.",
          explanation: "Ótimo ouvido! “Sorry, I couldn't hear you.”",
          correction: "A frase é **Sorry, I couldn't hear you.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The exam was hard, but I ",
          after: " pass it.",
          options: ["could", "managed to", "can"],
          correctAnswer: "managed to",
          hint: "**Numa situação específica no passado, com esforço**: managed to (ou was able to), não *could*. We managed to catch the last train.",
          explanation: "Isso aí! Situação específica → managed to. Set 12 completo! 🎉",
          correction: "Quase! Situação específica → **managed to**.",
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

import createLessonScreen from "../../LessonScreen";

// Question tags & indirect questions (B1-B2), aula 5 (Indirect yes/no questions): Do you know if…?
// Set 33 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pergunta indireta de sim/não**: Do you know / Can you tell me + if / whether + ordem afirmativa: Is the shop open? → Do you know if the shop is open?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Do you know ",
          after: " the shop is open?",
          options: ["that", "what", "if"],
          correctAnswer: "if",
          hint: HINT,
          explanation: "Isso aí! Sim/não → if.",
          correction: "Quase! Sim/não → **if**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Can you tell me if this bus ",
          after: " to Miami Beach?",
          options: ["does go", "go", "goes"],
          correctAnswer: "goes",
          hint: HINT,
          explanation: "Isso aí! Ordem afirmativa → goes.",
          correction: "Quase! Ordem afirmativa → **goes**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'd like to know ",
          after: " breakfast is included.",
          answer: "whether",
          instruction: "Type the word for “se”. Starts with w.",
          hint: HINT,
          explanation: "Isso! whether (= if).",
          correction: "A resposta é **whether**. whether (= if).",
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
            ["Is it open?", "Do you know if it's open?"],
            ["Does it hurt?", "Can you tell me if it hurts?"],
            ["Can I park here?", "Do you know if I can park here?"],
            ["Is there Wi-Fi?", "Do you know if there's Wi-Fi?"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the direct question, then the indirect one.",
          hint: HINT,
          explanation: "Mandou bem! Sim/não indiretas.",
          correction: "Esse par não combina. Is it open? = Do you know if it's open? · Does it hurt? = Can you tell me if it hurts? · Can I park here? = Do you know if I can park here? · Is there Wi-Fi? = Do you know if there's Wi-Fi?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Do you know if the pool is open today?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm338S5.mp3"),
          options: [
            "Do you know if the pool is open today?",
            "Do you know if is the pool open today?",
            "Do you know if the beach is open today?",
          ],
          correctAnswer: "Do you know if the pool is open today?",
          hint: "Escute a ordem e pool / beach.",
          explanation: "Ótimo ouvido! “Do you know if the pool is open today?”",
          correction: "A frase é **Do you know if the pool is open today?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você sabe se ela vem?",
          answer: ["Do", "you", "know", "if", "she", "is", "coming"],
          bank: ["Do", "you", "know", "if", "she", "is", "coming", "does", "come"],
          hint: HINT,
          explanation: "Perfeito! “Do you know if she is coming?” if + ordem afirmativa.",
          correction: "O certo é **Do you know if she is coming?** if + ordem afirmativa.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Could you check if there ",
          after: " any rooms available?",
          options: ["are there", "are", "is it"],
          correctAnswer: "are",
          hint: HINT,
          explanation: "Isso aí! → there are.",
          correction: "Quase! → there **are**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Do you know if they ",
          after: " (accept) credit cards? (presente)",
          answer: "accept",
          hint: HINT,
          explanation: "Isso! if they accept.",
          correction: "A resposta é **accept**. if they accept.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Can you tell me if this seat is taken?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm338S9.mp3"),
          options: [
            "Can you tell me if this seat is free?",
            "Can you tell me is this seat taken?",
            "Can you tell me if this seat is taken?",
          ],
          correctAnswer: "Can you tell me if this seat is taken?",
          hint: "Escute taken / free e a ordem.",
          explanation: "Ótimo ouvido! “Can you tell me if this seat is taken?”",
          correction: "A frase é **Can you tell me if this seat is taken?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm not sure if I ",
          after: " the right address.",
          options: ["do have", "have", "have I"],
          correctAnswer: "have",
          hint: HINT,
          explanation: "Isso aí! Ordem afirmativa → I have. Lição completa! 🎉",
          correction: "Quase! Ordem afirmativa → I **have**.",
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

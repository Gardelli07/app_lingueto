import createLessonScreen from "../../LessonScreen";

// Future forms (B1-B2), aula 7 (Review): Revisão do Set 10: formas de futuro.
// Set 10 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Decidiu agora → will. Já tinha decidido antes → going to. Vendo a evidência → going to.";
const HINT_2 =
  "Present continuous para compromissos combinados com outra pessoa, com hora / data: I'm meeting Anna at 7.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's cold in here. I ",
          after: " close the window.",
          options: ["'ll", "'m going to", "close"],
          correctAnswer: "'ll",
          hint: HINT,
          explanation: "Isso aí! Decisão na hora → I'll.",
          correction: "Quase! Decisão na hora → I'll.",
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
          after: " my dentist at 4 p.m. tomorrow.",
          options: ["see", "'m seeing", "'ll see maybe"],
          correctAnswer: "'m seeing",
          hint: HINT_2,
          explanation: "Isso aí! Compromisso → I'm seeing.",
          correction: "Quase! Compromisso → I'm seeing.",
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
            ["will", "decisão na hora"],
            ["going to", "plano"],
            ["present continuous", "compromisso"],
            ["present simple", "horário fixo"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! As formas de futuro.",
          correction: "Esse par não combina. will = decisão na hora · going to = plano · present continuous = compromisso · present simple = horário fixo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The bus ",
          after: " (leave) at 7:30 every morning.",
          answer: "leaves",
          hint: "Present simple para horários fixos (trens, voos, aulas, eventos): The train leaves at 9:15.",
          explanation: "Isso! Horário → leaves.",
          correction: "A resposta é **leaves**. Horário → leaves.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Look at that car! It's going to crash!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm185S5.mp3"),
          options: [
            "Look at that car! It'll crash one day.",
            "Look at that bike! It's going to crash!",
            "Look at that car! It's going to crash!",
          ],
          correctAnswer: "Look at that car! It's going to crash!",
          hint: "Escute car / bike e going to crash.",
          explanation: "Ótimo ouvido! “Look at that car! It's going to crash!”",
          correction: "A frase é **Look at that car! It's going to crash!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós vamos visitar a Itália no verão.",
          answer: ["We're", "going", "to", "visit", "Italy", "in", "the", "summer"],
          bank: [
            "We're",
            "going",
            "to",
            "visit",
            "Italy",
            "in",
            "the",
            "summer",
            "will",
            "visits",
          ],
          hint: "**be going to + verbo**: plano já decidido (I'm going to study medicine) e previsão com evidência (Look at the clouds! It's going to rain).",
          explanation: "Perfeito! “We're going to visit Italy in the summer.” Plano → going to.",
          correction: "O certo é **We're going to visit Italy in the summer.** Plano → going to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'll text you as soon as the meeting ",
          after: ".",
          options: ["will end", "ended", "ends"],
          correctAnswer: "ends",
          hint: "Depois de when, as soon as, until, before, after, if falando do futuro, use o presente: I'll call you when I arrive (não *will arrive*).",
          explanation: "Isso aí! as soon as + presente: ends.",
          correction: "Quase! as soon as + presente: **ends**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Don't worry, I will ",
          after: " forget.",
          answer: "not",
          hint: "**will + verbo**: decisão na hora (I'll get it!), promessa (I'll call you), oferta (I'll help) e previsão / opinião (I think it will rain).",
          explanation: "Isso! Promessa → will not forget (won't forget).",
          correction: "A resposta é **not**. Promessa → will not forget (won't forget).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "What time does the conference start?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm185S9.mp3"),
          options: [
            "What time does the conference start?",
            "What time will the conference end?",
            "What time does the concert start?",
          ],
          correctAnswer: "What time does the conference start?",
          hint: "Escute conference / concert e start / end.",
          explanation: "Ótimo ouvido! “What time does the conference start?”",
          correction: "A frase é **What time does the conference start?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Are you free tonight? – No, I ",
          after: " out with friends.",
          options: ["go", "'m going", "went"],
          correctAnswer: "'m going",
          hint: HINT_2,
          explanation: "Isso aí! Compromisso → I'm going out. Set 10 completo! 🎉",
          correction: "Quase! Compromisso → I'm going out.",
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

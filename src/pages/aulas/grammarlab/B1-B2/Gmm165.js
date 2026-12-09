import createLessonScreen from "../../LessonScreen";

// Present perfect continuous (B1-B2), aula 7 (Review): Revisão do Set 7: present perfect continuous.
// Set 7 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**have / has + been + -ing**: I've been waiting · She's been working. Ação que começou no passado e continua (ou acabou de parar).";
const HINT_2 =
  "**Para perguntar a duração**: How long have / has + sujeito + been + -ing? · How long have you been studying?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I've been ",
          after: " for you for an hour!",
          options: ["waited", "waiting", "wait"],
          correctAnswer: "waiting",
          hint: HINT,
          explanation: "Isso aí! been + waiting.",
          correction: "Quase! been + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's been living in Rome ",
          after: " 2021.",
          options: ["for", "ago", "since"],
          correctAnswer: "since",
          hint: "for + período (for two hours, for a week) · since + ponto de partida (since 9 a.m., since Monday, since 2020).",
          explanation: "Mandou bem! since 2021.",
          correction: "Quase! Ano de início → **since**.",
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
            ["How long…?", "Há quanto tempo…?"],
            ["for ages", "há muito tempo"],
            ["recently", "recentemente"],
            ["all day", "o dia todo"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT_2,
          explanation: "Perfeito! Expressões do set.",
          correction: "Esse par não combina. How long = há quanto tempo · for ages = há muito tempo · recently = recentemente · all day = o dia todo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "How long have you been ",
          after: " (learn) Spanish?",
          answer: "learning",
          hint: HINT_2,
          explanation: "Isso! been + learning.",
          correction: "A resposta é **learning**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You look tired. Have you been working late?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm165S5.mp3"),
          options: [
            "You look tired. Have you been working late?",
            "You look tired. Have you been walking a lot?",
            "You look happy. Have you been working late?",
          ],
          correctAnswer: "You look tired. Have you been working late?",
          hint: "Escute tired ou happy, e working late ou walking a lot.",
          explanation: "Ótimo ouvido! Resultado visível → been working.",
          correction: "A frase é **You look tired. Have you been working late?** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu conheço o Tom há anos.",
          answer: ["I've", "known", "Tom", "for", "years"],
          bank: ["I've", "known", "Tom", "for", "years", "been", "knowing"],
          hint: "Verbos de estado (know, like, love, want, believe, belong, have = possuir) não usam continuous: I've known her for years (não *I've been knowing*).",
          explanation: "Muito bem! know = estado → I've known.",
          correction: "O certo é **I've known Tom for years.**",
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
          after: " two chapters of my thesis so far.",
          options: ["have written", "have been writing", "am writing"],
          correctAnswer: "have written",
          hint: "Quantidade / resultado (how many, 3 emails) → present perfect simple: I've written 3 emails. Duração / atividade (all day, how long) → continuous: I've been writing all day.",
          explanation: "Isso aí! Quantidade → have written.",
          correction: "Quase! Quantidade (two chapters) → simple.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My legs hurt. I've been ",
          after: " all day.",
          options: ["walked", "walk", "walking"],
          correctAnswer: "walking",
          hint: "Resultado visível agora (cansado, molhado, sujo) → present perfect continuous explica: You've been running!",
          explanation: "Mandou bem! been + walking.",
          correction: "Quase! been + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It hasn't been raining since Tuesday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm165S9.mp3"),
          options: [
            "It has been raining since Tuesday.",
            "It hasn't been raining since Tuesday.",
            "It hasn't been raining since Thursday.",
          ],
          correctAnswer: "It hasn't been raining since Tuesday.",
          hint: "Escute hasn't ou has, e Tuesday ou Thursday.",
          explanation: "Perfeito! Negativa: hasn't been raining.",
          correction: "A frase é **It hasn't been raining since Tuesday.** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They've been ",
          after: " (save) money for a new car.",
          answer: "saving",
          hint: HINT,
          explanation: "Isso! save → saving. Set 7 completo! 🎉",
          correction: "Quase lá! A resposta é **saving** (tira o e).",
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

import createLessonScreen from "../../LessonScreen";

// Past perfect (B1-B2), aula 3 (Negatives & questions): hadn't · Had you…?
// Set 8 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Negativa**: hadn't + particípio. Pergunta: Had + sujeito + particípio? Resposta: Yes, I had. / No, I hadn't.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " met him before the party.",
          options: ["haven't", "didn't", "hadn't"],
          correctAnswer: "hadn't",
          hint: HINT,
          explanation: "Isso aí! Negativa: hadn't + particípio.",
          correction: "Quase! Negativa: **hadn't** + particípio.",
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
          after: " you ever been to Paris before 2019?",
          options: ["Had", "Have", "Did"],
          correctAnswer: "Had",
          hint: HINT,
          explanation: "Isso aí! Antes de 2019 → Had you…?",
          correction: "Quase! Antes de 2019 → **Had** you…?",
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
          after: " (finish) her work when the boss arrived.",
          answer: "finished",
          hint: HINT,
          explanation: "Isso! hadn't + finished.",
          correction: "A resposta é **finished**. hadn't + finished.",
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
            ["Had you met her?", "Você já tinha conhecido ela?"],
            ["Yes, I had.", "Sim, tinha."],
            ["No, I hadn't.", "Não, não tinha."],
            ["Why had he left?", "Por que ele tinha saído?"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Perguntas e respostas curtas.",
          correction: "Esse par não combina. Had you met her? = Você já tinha conhecido ela? · Yes, I had. = Sim, tinha. · No, I hadn't. = Não, não tinha. · Why had he left? = Por que ele tinha saído?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Had you eaten before you came?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm168S5.mp3"),
          options: [
            "Have you eaten before you came?",
            "Had you eaten before you came?",
            "Had you eaten before you left?",
          ],
          correctAnswer: "Had you eaten before you came?",
          hint: "Escute Had ou Have, e came ou left.",
          explanation: "Ótimo ouvido! “Had you eaten before you came?”",
          correction: "A frase é **Had you eaten before you came?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eles não tinham reservado uma mesa.",
          answer: ["They", "hadn't", "booked", "a", "table"],
          bank: ["They", "hadn't", "booked", "a", "table", "haven't", "book"],
          hint: HINT,
          explanation: "Perfeito! “They hadn't booked a table.” Negativa: hadn't booked.",
          correction: "O certo é **They hadn't booked a table.** Negativa: hadn't booked.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Had she seen the film? – No, she ",
          after: ".",
          options: ["didn't", "hadn't", "hasn't"],
          correctAnswer: "hadn't",
          hint: HINT,
          explanation: "Isso aí! Resposta curta: No, she hadn't.",
          correction: "Quase! Resposta curta: No, she **hadn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "",
          after: " (have) they finished when you called? – Yes, they had.",
          answer: "Had",
          hint: HINT,
          explanation: "Isso! Pergunta: Had they…?",
          correction: "A resposta é **Had**. Pergunta: Had they…?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We hadn't heard the news.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm168S9.mp3"),
          options: [
            "We hadn't heard the news.",
            "We haven't heard the news.",
            "We hadn't read the news.",
          ],
          correctAnswer: "We hadn't heard the news.",
          hint: "Escute hadn't ou haven't, e heard ou read.",
          explanation: "Ótimo ouvido! “We hadn't heard the news.”",
          correction: "A frase é **We hadn't heard the news.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Why ",
          after: " the meeting been cancelled?",
          options: ["did", "was", "had"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Why had the meeting been cancelled? Lição completa! 🎉",
          correction: "Quase! Why **had** the meeting been cancelled?",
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

import createLessonScreen from "../../LessonScreen";

// SET 18 (B1-B2), aula 3 (Negatives): hadn't · wouldn't have.
// Set 18 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Negativas**: hadn't + particípio (na parte do if) e wouldn't have + particípio (no resultado).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If she ",
          after: " helped, we wouldn't have finished.",
          options: ["didn't", "hadn't", "wouldn't"],
          correctAnswer: "hadn't",
          hint: HINT,
          explanation: "Isso aí! Parte do if → hadn't helped.",
          correction: "Quase! Parte do if → **hadn't** helped.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you had worn a coat, you ",
          after: " cold.",
          options: ["wouldn't have been", "wouldn't be", "hadn't been"],
          correctAnswer: "wouldn't have been",
          hint: HINT,
          explanation: "Isso aí! Resultado negativo → wouldn't have been.",
          correction: "Quase! Resultado negativo → **wouldn't have been**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If it had not rained, we would ",
          after: " (not) have cancelled the picnic.",
          answer: "not",
          hint: HINT,
          explanation: "Isso! would not have.",
          correction: "A resposta é **not**. would not have.",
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
            ["hadn't", "had not"],
            ["wouldn't have", "would not have"],
            ["I'd", "I had / I would"],
            ["couldn't have", "could not have"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the short form, then the full form.",
          hint: HINT,
          explanation: "Mandou bem! Formas negativas.",
          correction: "Esse par não combina. hadn't = had not · wouldn't have = would not have · I'd = I had / I would · couldn't have = could not have.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If he hadn't called, I wouldn't have known.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm235S5.mp3"),
          options: [
            "If he had called, I would have known.",
            "If she hadn't called, I wouldn't have known.",
            "If he hadn't called, I wouldn't have known.",
          ],
          correctAnswer: "If he hadn't called, I wouldn't have known.",
          hint: "Escute hadn't / had e he / she.",
          explanation: "Ótimo ouvido! “If he hadn't called, I wouldn't have known.”",
          correction: "A frase é **If he hadn't called, I wouldn't have known.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu não tivesse caído, eu não teria me machucado.",
          answer: [
            "If",
            "I",
            "hadn't",
            "fallen,",
            "I",
            "wouldn't",
            "have",
            "got",
            "hurt",
          ],
          bank: [
            "If",
            "I",
            "hadn't",
            "fallen,",
            "I",
            "wouldn't",
            "have",
            "got",
            "hurt",
            "didn't",
            "won't",
          ],
          hint: HINT,
          explanation: "Perfeito! “If I hadn't fallen, I wouldn't have got hurt.” hadn't…, wouldn't have…",
          correction: "O certo é **If I hadn't fallen, I wouldn't have got hurt.** hadn't…, wouldn't have…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We wouldn't have met if you ",
          after: " to that party.",
          options: ["didn't go", "hadn't gone", "wouldn't go"],
          correctAnswer: "hadn't gone",
          hint: HINT,
          explanation: "Isso aí! Parte do if → hadn't gone.",
          correction: "Quase! Parte do if → **hadn't gone**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I had not missed the train, I ",
          after: " (not / be) late.",
          answer: "would not have been",
          instruction: "Type 4 words, without contractions.",
          hint: HINT,
          explanation: "Isso! would not have been.",
          correction: "A resposta é **would not have been**. would not have been.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If you hadn't reminded me, I would have forgotten.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm235S9.mp3"),
          options: [
            "If you hadn't reminded me, I would have forgotten.",
            "If you hadn't reminded me, I wouldn't have remembered.",
            "If you had reminded me, I wouldn't have forgotten.",
          ],
          correctAnswer: "If you hadn't reminded me, I would have forgotten.",
          hint: "Escute com atenção cada parte.",
          explanation: "Ótimo ouvido! “If you hadn't reminded me, I would have forgotten.”",
          correction: "A frase é **If you hadn't reminded me, I would have forgotten.** Use o botão 0.5× para ouvir de novo.",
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
          after: " fixed the car, we couldn't have travelled.",
          options: ["didn't", "haven't", "hadn't"],
          correctAnswer: "hadn't",
          hint: HINT,
          explanation: "Isso aí! Parte do if → hadn't fixed. Lição completa! 🎉",
          correction: "Quase! Parte do if → **hadn't** fixed.",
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

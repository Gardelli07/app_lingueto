import createLessonScreen from "../../LessonScreen";

// SET 19 (B1-B2), aula 4 (Wish + past perfect): arrependimento sobre o passado.
// Set 19 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**I wish + had + particípio = arrependimento sobre o passado**: I wish I hadn't said that. (Mas eu disse.)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish I ",
          after: " that. Now she's angry.",
          options: ["hadn't said", "didn't say", "don't say"],
          correctAnswer: "hadn't said",
          hint: HINT,
          explanation: "Isso aí! Passado → wish + hadn't said.",
          correction: "Quase! Passado → wish + **hadn't said**.",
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
          after: " harder at school.",
          options: ["studied", "had studied", "would study"],
          correctAnswer: "had studied",
          hint: HINT,
          explanation: "Isso aí! Arrependimento → had studied.",
          correction: "Quase! Arrependimento → **had studied**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I wish I had ",
          after: " (bring) my camera. The view is amazing!",
          answer: "brought",
          hint: HINT,
          explanation: "Isso! had + brought.",
          correction: "A resposta é **brought**. had + brought.",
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
            ["I wish I had gone.", "Queria ter ido."],
            [
              "I wish I hadn't eaten so much.",
              "Queria não ter comido tanto.",
            ],
            ["I wish I had known.", "Queria ter sabido."],
            [
              "I wish I hadn't sold my car.",
              "Queria não ter vendido meu carro.",
            ],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Wish + past perfect.",
          correction: "Esse par não combina. I wish I had gone. = Queria ter ido. · I wish I hadn't eaten so much. = Queria não ter comido tanto. · I wish I had known. = Queria ter sabido. · I wish I hadn't sold my car. = Queria não ter vendido meu carro..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I wish I had taken that job in Miami.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm242S5.mp3"),
          options: [
            "I wish I hadn't taken that job in Miami.",
            "I wish I had taken that job in Tampa.",
            "I wish I had taken that job in Miami.",
          ],
          correctAnswer: "I wish I had taken that job in Miami.",
          hint: "Escute had / hadn't e Miami / Tampa.",
          explanation: "Ótimo ouvido! “I wish I had taken that job in Miami.”",
          correction: "A frase é **I wish I had taken that job in Miami.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu queria não ter perdido o voo.",
          answer: ["I", "wish", "I", "hadn't", "missed", "the", "flight"],
          bank: [
            "I",
            "wish",
            "I",
            "hadn't",
            "missed",
            "the",
            "flight",
            "didn't",
            "miss",
          ],
          hint: HINT,
          explanation: "Perfeito! “I wish I hadn't missed the flight.” wish + hadn't + part.",
          correction: "O certo é **I wish I hadn't missed the flight.** wish + hadn't + part.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He wishes he ",
          after: " to the party last night.",
          options: ["had gone", "went", "goes"],
          correctAnswer: "had gone",
          hint: HINT,
          explanation: "Isso aí! Passado → had gone.",
          correction: "Quase! Passado → **had gone**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I wish I had not ",
          after: " (spend) so much money.",
          answer: "spent",
          hint: HINT,
          explanation: "Isso! had not + spent.",
          correction: "A resposta é **spent**. had not + spent.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Do you wish you had studied something different?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm242S9.mp3"),
          options: [
            "Do you wish you studied something different?",
            "Do you wish you had studied something different?",
            "Do you wish you had chosen something different?",
          ],
          correctAnswer: "Do you wish you had studied something different?",
          hint: "Escute had studied / studied / had chosen.",
          explanation: "Ótimo ouvido! “Do you wish you had studied something different?”",
          correction: "A frase é **Do you wish you had studied something different?** Use o botão 0.5× para ouvir de novo.",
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
          after: " me the truth from the beginning.",
          options: ["had told", "told", "would tell"],
          correctAnswer: "had told",
          hint: HINT,
          explanation: "Isso aí! Passado → had told. Lição completa! 🎉",
          correction: "Quase! Passado → **had told**.",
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

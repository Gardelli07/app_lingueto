import createLessonScreen from "../../LessonScreen";

// Non-defining relative clauses (B1-B2), aula 3 (Whose, where, when): nas orações não definidoras.
// Set 25 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**whose / where / when também aparecem com vírgulas**: Lisbon, where I studied, is lovely. My aunt, whose son is a pilot, … In 2015, when I moved here, …";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Lisbon, ",
          after: " I studied, is lovely.",
          options: ["which", "when", "where"],
          correctAnswer: "where",
          hint: HINT,
          explanation: "Isso aí! Lugar → where.",
          correction: "Quase! Lugar → **where**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My aunt, ",
          after: " son is a pilot, travels for free.",
          options: ["whose", "who", "which"],
          correctAnswer: "whose",
          hint: HINT,
          explanation: "Isso aí! Posse → whose.",
          correction: "Quase! Posse → **whose**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "In 2019, ",
          after: " I moved to Florida, I didn't speak English.",
          answer: "when",
          hint: HINT,
          explanation: "Isso! Tempo → when.",
          correction: "A resposta é **when**. Tempo → when.",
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
            ["Key West,", "where Hemingway lived, …"],
            ["My neighbour,", "whose dog is huge, …"],
            ["Last summer,", "when we went to Miami, …"],
            ["My uncle,", "who is a chef, …"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Whose, where, when.",
          correction: "Esse par não combina. Key West, = where Hemingway lived, … · My neighbour, = whose dog is huge, … · Last summer, = when we went to Miami, … · My uncle, = who is a chef, ….",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Naples, where my parents live, is very quiet.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm281S5.mp3"),
          options: [
            "Naples, where my parents live, is very quiet.",
            "Naples, where my parents live, is very busy.",
            "Tampa, where my parents live, is very quiet.",
          ],
          correctAnswer: "Naples, where my parents live, is very quiet.",
          hint: "Escute quiet / busy e Naples / Tampa.",
          explanation: "Ótimo ouvido! “Naples, where my parents live, is very quiet.”",
          correction: "A frase é **Naples, where my parents live, is very quiet.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Minha vizinha, cujo marido é médico, é muito gentil.",
          answer: [
            "My",
            "neighbour,",
            "whose",
            "husband",
            "is",
            "a",
            "doctor,",
            "is",
            "very",
            "kind",
          ],
          bank: [
            "My",
            "neighbour,",
            "whose",
            "husband",
            "is",
            "a",
            "doctor,",
            "is",
            "very",
            "kind",
            "who",
            "who's",
          ],
          hint: HINT,
          explanation: "Perfeito! “My neighbour, whose husband is a doctor, is very kind.” whose + vírgulas.",
          correction: "O certo é **My neighbour, whose husband is a doctor, is very kind.** whose + vírgulas.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Christmas, ",
          after: " the whole family gets together, is my favourite time.",
          options: ["where", "which", "when"],
          correctAnswer: "when",
          hint: HINT,
          explanation: "Isso aí! Tempo → when.",
          correction: "Quase! Tempo → **when**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Cuba, ",
          after: " my grandparents were born, is very close to Florida.",
          answer: "where",
          hint: HINT,
          explanation: "Isso! Lugar → where.",
          correction: "A resposta é **where**. Lugar → where.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Sarah, whose sister I met at the party, is a lawyer.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm281S9.mp3"),
          options: [
            "Sarah, whose brother I met at the party, is a lawyer.",
            "Sarah, whose sister I met at the party, is a lawyer.",
            "Sarah, whose sister I met at the party, is a doctor.",
          ],
          correctAnswer: "Sarah, whose sister I met at the party, is a lawyer.",
          hint: "Escute sister / brother e lawyer / doctor.",
          explanation: "Ótimo ouvido! “Sarah, whose sister I met at the party, is a lawyer.”",
          correction: "A frase é **Sarah, whose sister I met at the party, is a lawyer.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The hotel, ",
          after: " we stayed last year, has closed.",
          options: ["where", "when", "whose"],
          correctAnswer: "where",
          hint: HINT,
          explanation: "Isso aí! Lugar → where. Lição completa! 🎉",
          correction: "Quase! Lugar → **where**.",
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

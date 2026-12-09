import createLessonScreen from "../../LessonScreen";

// Defining relative clauses (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 24 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**who (ou that) = que, para pessoas**: The woman who lives next door is a doctor.";
const HINT_2 =
  "**where = onde (lugares)**: the café where we met. when = em que (momentos): the day when I arrived.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The waiter ",
          after: " served us was very friendly.",
          options: ["which", "whose", "who"],
          correctAnswer: "who",
          hint: HINT,
          explanation: "Isso aí! Pessoa → who.",
          correction: "Quase! Pessoa → **who**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The museum ",
          after: " we visited was amazing.",
          options: ["that", "who", "whose"],
          correctAnswer: "that",
          hint: "**which ou that = que, para coisas e animais**: The phone that I bought is great. The bus which goes to the beach…",
          explanation: "Isso aí! Coisa → that.",
          correction: "Quase! Coisa → **that**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That's the beach ",
          after: " we saw the dolphins.",
          options: ["which", "when", "where"],
          correctAnswer: "where",
          hint: HINT_2,
          explanation: "Isso aí! Lugar → where.",
          correction: "Quase! Lugar → **where**.",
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
            ["who", "pessoas"],
            ["which / that", "coisas"],
            ["where", "lugares"],
            ["whose", "posse"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a pronoun, then what it refers to.",
          hint: "who (pessoas) · which/that (coisas) · where (lugares) · when (tempo) · whose (posse). O pronome objeto pode sair.",
          explanation: "Mandou bem! Pronomes relativos.",
          correction: "Esse par não combina. who = pessoas · which / that = coisas · where = lugares · whose = posse.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The guy whose car we borrowed is from Texas.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm278S5.mp3"),
          options: [
            "The guy whose car we borrowed is from Texas.",
            "The guy whose house we borrowed is from Texas.",
            "The guy who we borrowed is from Texas.",
          ],
          correctAnswer: "The guy whose car we borrowed is from Texas.",
          hint: "Escute car / house e whose / who.",
          explanation: "Ótimo ouvido! “The guy whose car we borrowed is from Texas.”",
          correction: "A frase é **The guy whose car we borrowed is from Texas.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "2020 was the year ",
          after: " everything changed.",
          answer: "when",
          hint: HINT_2,
          explanation: "Isso! Tempo → when.",
          correction: "A resposta é **when**. Tempo → when.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "A cidade em que eu moro é pequena.",
          answer: ["The", "city", "I", "live", "in", "is", "small"],
          bank: ["The", "city", "I", "live", "in", "is", "small", "where", "on"],
          hint: "**A preposição pode ir para o final**: This is the house (that) I grew up in. The person I talked to. Formal: the house in which I grew up.",
          explanation: "Perfeito! “The city I live in is small.” Preposição no final.",
          correction: "O certo é **The city I live in is small.** Preposição no final.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Is that the woman ",
          after: " son plays for the Miami Heat?",
          options: ["who", "whose", "which"],
          correctAnswer: "whose",
          hint: "**whose = cujo / de quem (posse)**: That's the man whose car was stolen. (= o carro dele foi roubado)",
          explanation: "Isso aí! Posse → whose.",
          correction: "Quase! Posse → **whose**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The souvenirs we bought were very cheap.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm278S9.mp3"),
          options: [
            "The souvenirs we bought were very expensive.",
            "The souvenirs we bought were very cheap.",
            "The snacks we bought were very cheap.",
          ],
          correctAnswer: "The souvenirs we bought were very cheap.",
          hint: "Escute cheap / expensive e souvenirs / snacks.",
          explanation: "Ótimo ouvido! “The souvenirs we bought were very cheap.”",
          correction: "A frase é **The souvenirs we bought were very cheap.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "A lifeguard is someone ",
          after: " watches swimmers at the beach.",
          answer: "who",
          hint: HINT,
          explanation: "Isso! Pessoa → who. Set 24 completo! 🎉",
          correction: "A resposta é **who**. Pessoa → who.",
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

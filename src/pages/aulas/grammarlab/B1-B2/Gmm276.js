import createLessonScreen from "../../LessonScreen";

// Defining relative clauses (B1-B2), aula 5 (Leaving out the pronoun): quando o pronome é objeto.
// Set 24 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Se depois do pronome vem outro sujeito (I, you, she…), o pronome é objeto e pode sair: The book (that) I'm reading. Se vem verbo, não pode sair: The man who lives here.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The book ",
          after: " is very long.",
          options: ["who I'm reading it", "where I'm reading", "I'm reading"],
          correctAnswer: "I'm reading",
          hint: HINT,
          explanation: "Isso aí! Pronome objeto pode sair → I'm reading.",
          correction: "Quase! Pronome objeto pode sair → **I'm reading**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The man ",
          after: " here is American.",
          options: ["lives", "who lives", "he lives"],
          correctAnswer: "who lives",
          hint: HINT,
          explanation: "Isso aí! Pronome sujeito não sai → who lives.",
          correction: "Quase! Pronome sujeito não sai → **who lives**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The pizza we ordered ",
          after: " (be) cold. (passado)",
          answer: "was",
          hint: HINT,
          explanation: "Isso! The pizza (that) we ordered was cold.",
          correction: "A resposta é **was**. The pizza (that) we ordered was cold.",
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
            ["The film I saw", "= the film that I saw"],
            ["The people I met", "= the people who I met"],
            ["The car I want", "= the car that I want"],
            ["The place we visited", "= the place that we visited"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a phrase, then its full form.",
          hint: HINT,
          explanation: "Mandou bem! Pronome omitido.",
          correction: "Esse par não combina. The film I saw = = the film that I saw · The people I met = = the people who I met · The car I want = = the car that I want · The place we visited = = the place that we visited.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The shoes I bought yesterday are too small.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm276S5.mp3"),
          options: [
            "The shoes I bought yesterday are too small.",
            "The shoes I bought yesterday are too big.",
            "The shirt I bought yesterday is too small.",
          ],
          correctAnswer: "The shoes I bought yesterday are too small.",
          hint: "Escute small / big e shoes / shirt.",
          explanation: "Ótimo ouvido! “The shoes I bought yesterday are too small.”",
          correction: "A frase é **The shoes I bought yesterday are too small.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O presente que você me deu é lindo.",
          answer: ["The", "present", "you", "gave", "me", "is", "beautiful"],
          bank: [
            "The",
            "present",
            "you",
            "gave",
            "me",
            "is",
            "beautiful",
            "who",
            "give",
          ],
          hint: HINT,
          explanation: "Perfeito! “The present you gave me is beautiful.” Pronome objeto omitido.",
          correction: "O certo é **The present you gave me is beautiful.** Pronome objeto omitido.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The girl ",
          after: " was really nice.",
          options: ["I met her", "I met", "who I met her"],
          correctAnswer: "I met",
          hint: HINT,
          explanation: "Isso aí! Pronome objeto pode sair → I met.",
          correction: "Quase! Pronome objeto pode sair → **I met**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Is this the key you ",
          after: " (look) for? (past continuous)",
          answer: "were looking",
          hint: HINT,
          explanation: "Isso! the key (that) you were looking for.",
          correction: "A resposta é **were looking**. the key (that) you were looking for.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Everything you told me was true.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm276S9.mp3"),
          options: [
            "Everything you told me was false.",
            "Everything you showed me was true.",
            "Everything you told me was true.",
          ],
          correctAnswer: "Everything you told me was true.",
          hint: "Escute true / false e told / showed.",
          explanation: "Ótimo ouvido! “Everything you told me was true.”",
          correction: "A frase é **Everything you told me was true.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The woman ",
          after: " here is very nice.",
          options: ["who works", "works", "she works"],
          correctAnswer: "who works",
          hint: HINT,
          explanation: "Isso aí! Pronome sujeito não sai → who works. Lição completa! 🎉",
          correction: "Quase! Pronome sujeito não sai → **who works**.",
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

import createLessonScreen from "../../LessonScreen";

// Narrative tenses (B1-B2), aula 2 (Setting the scene): past continuous para o cenário.
// Set 9 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Para descrever o cenário de uma história (tempo, lugar, o que estava acontecendo), use o past continuous: The wind was blowing.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It was a cold night. The wind ",
          after: ".",
          options: ["was blowing", "blew", "had blown"],
          correctAnswer: "was blowing",
          hint: HINT,
          explanation: "Isso aí! Cenário → was blowing.",
          correction: "Quase! Cenário → **was blowing**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "People ",
          after: " in the park when the storm started.",
          options: ["walked", "had walked", "were walking"],
          correctAnswer: "were walking",
          hint: HINT,
          explanation: "Isso aí! Ação em andamento → were walking.",
          correction: "Quase! Ação em andamento → **were walking**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The children were ",
          after: " (play) in the garden.",
          answer: "playing",
          hint: HINT,
          explanation: "Isso! were + playing.",
          correction: "A resposta é **playing**. were + playing.",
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
            ["The rain was falling.", "A chuva caía."],
            ["The music was playing.", "A música tocava."],
            ["Everyone was dancing.", "Todo mundo dançava."],
            ["The fire was burning.", "O fogo queimava."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Frases de cenário.",
          correction: "Esse par não combina. The rain was falling. = A chuva caía. · The music was playing. = A música tocava. · Everyone was dancing. = Todo mundo dançava. · The fire was burning. = O fogo queimava..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It was getting dark and I was feeling nervous.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm174S5.mp3"),
          options: [
            "It was getting cold and I was feeling nervous.",
            "It was getting dark and I was feeling nervous.",
            "It was getting dark and I was feeling tired.",
          ],
          correctAnswer: "It was getting dark and I was feeling nervous.",
          hint: "Escute dark / cold e nervous / tired.",
          explanation: "Ótimo ouvido! “It was getting dark and I was feeling nervous.”",
          correction: "A frase é **It was getting dark and I was feeling nervous.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Estava nevando lá fora.",
          answer: ["It", "was", "snowing", "outside"],
          bank: ["It", "was", "snowing", "outside", "snowed", "were"],
          hint: HINT,
          explanation: "Perfeito! “It was snowing outside.” Cenário → was snowing.",
          correction: "O certo é **It was snowing outside.** Cenário → was snowing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Nobody noticed the man because everyone ",
          after: " the game.",
          options: ["was watching", "watched", "had watched"],
          correctAnswer: "was watching",
          hint: HINT,
          explanation: "Isso aí! Em andamento → was watching.",
          correction: "Quase! Em andamento → **was watching**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The sun was ",
          after: " (shine), so we went to the beach.",
          answer: "shining",
          hint: HINT,
          explanation: "Isso! shine → shining.",
          correction: "A resposta é **shining**. shine → shining.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "A dog was barking somewhere in the distance.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm174S9.mp3"),
          options: [
            "A dog was barking somewhere in the dark.",
            "A dog was barking somewhere in the distance.",
            "A dog barked somewhere in the distance.",
          ],
          correctAnswer: "A dog was barking somewhere in the distance.",
          hint: "Escute was barking e o final: distance ou dark.",
          explanation: "Ótimo ouvido! “A dog was barking somewhere in the distance.”",
          correction: "A frase é **A dog was barking somewhere in the distance.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I remember that day well. My mother ",
          after: " a song in the kitchen.",
          options: ["sang", "had sung", "was singing"],
          correctAnswer: "was singing",
          hint: HINT,
          explanation: "Isso aí! Cenário da lembrança → was singing. Lição completa! 🎉",
          correction: "Quase! Cenário da lembrança → **was singing**.",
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

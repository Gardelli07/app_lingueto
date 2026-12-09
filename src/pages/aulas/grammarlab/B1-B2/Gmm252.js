import createLessonScreen from "../../LessonScreen";

// SET 20 (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 20 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Voz passiva no presente**: am / is / are + particípio. O foco é no que sofre a ação: English is spoken all over the world. Rice is grown in Asia.";
const HINT_2 =
  "**Voz passiva no passado**: was / were + particípio: The bridge was built in 1932. The letters were sent yesterday.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Portuguese ",
          after: " in Brazil and Portugal.",
          options: ["is spoken", "speaks", "was spoke"],
          correctAnswer: "is spoken",
          hint: HINT,
          explanation: "Isso aí! → is spoken.",
          correction: "Quase! → **is spoken**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This church ",
          after: " in 1850.",
          options: ["built", "is built", "was built"],
          correctAnswer: "was built",
          hint: HINT_2,
          explanation: "Isso aí! Passado → was built.",
          correction: "Quase! Passado → **was built**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Harry Potter was written ",
          after: " J.K. Rowling.",
          options: ["of", "from", "by"],
          correctAnswer: "by",
          hint: "**Para dizer quem fez a ação, use by**: The book was written by J.K. Rowling. Só use by quando a informação é importante.",
          explanation: "Isso aí! → by.",
          correction: "Quase! → **by**.",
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
            ["is made", "é feito"],
            ["was made", "foi feito"],
            ["are made", "são feitos"],
            ["were made", "foram feitos"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Presente × passado.",
          correction: "Esse par não combina. is made = é feito · was made = foi feito · are made = são feitos · were made = foram feitos.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My wallet was found in the taxi.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm252S5.mp3"),
          options: [
            "My wallet was lost in the taxi.",
            "My wallet was found in the taxi.",
            "My wallet was found in the bus.",
          ],
          correctAnswer: "My wallet was found in the taxi.",
          hint: "Escute found / lost e taxi / bus.",
          explanation: "Ótimo ouvido! “My wallet was found in the taxi.”",
          correction: "A frase é **My wallet was found in the taxi.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Where was this photo ",
          after: " (take)?",
          answer: "taken",
          hint: "**Negativa**: isn't / aren't / wasn't / weren't + particípio. Pergunta: inverta o verbo be: Was it built…? Where are they made?",
          explanation: "Isso! was + taken.",
          correction: "A resposta é **taken**. was + taken.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Os convidados foram recebidos no aeroporto.",
          answer: ["The", "guests", "were", "met", "at", "the", "airport"],
          bank: [
            "The",
            "guests",
            "were",
            "met",
            "at",
            "the",
            "airport",
            "was",
            "meet",
          ],
          hint: HINT_2,
          explanation: "Perfeito! “The guests were met at the airport.” were + particípio.",
          correction: "O certo é **The guests were met at the airport.** were + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Pets ",
          after: " not allowed in the hotel.",
          options: ["are", "is", "do"],
          correctAnswer: "are",
          hint: "**Avisos e notícias usam muito a passiva**: Dogs are not allowed. Smoking is prohibited. Two men were arrested. Breakfast is included.",
          explanation: "Isso aí! Aviso → are.",
          correction: "Quase! Aviso → **are**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The meeting was cancelled at the last minute.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm252S9.mp3"),
          options: [
            "The meeting was moved at the last minute.",
            "The meeting was cancelled at the last minute.",
            "The party was cancelled at the last minute.",
          ],
          correctAnswer: "The meeting was cancelled at the last minute.",
          hint: "Escute cancelled / moved e meeting / party.",
          explanation: "Ótimo ouvido! “The meeting was cancelled at the last minute.”",
          correction: "A frase é **The meeting was cancelled at the last minute.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Someone painted the wall. → The wall was ",
          after: ".",
          answer: "painted",
          hint: "**Ativa**: foco em quem faz (Someone stole my bike). Passiva: foco no que aconteceu (My bike was stolen). Use a passiva quando quem fez não importa ou não se sabe.",
          explanation: "Isso! was + painted. Set 20 completo! 🎉",
          correction: "A resposta é **painted**. was + painted.",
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

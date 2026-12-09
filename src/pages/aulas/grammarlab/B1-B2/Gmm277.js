import createLessonScreen from "../../LessonScreen";

// Defining relative clauses (B1-B2), aula 6 (Prepositions in relative clauses): the person I talked to.
// Set 24 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**A preposição pode ir para o final**: This is the house (that) I grew up in. The person I talked to. Formal: the house in which I grew up.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "This is the house I grew up ",
          after: ".",
          options: ["on", "at", "in"],
          correctAnswer: "in",
          hint: HINT,
          explanation: "Isso aí! grow up in a house.",
          correction: "Quase! grow up **in** a house.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Who's the person you were talking ",
          after: "?",
          options: ["with to", "to", "at"],
          correctAnswer: "to",
          hint: HINT,
          explanation: "Isso aí! talk to someone.",
          correction: "Quase! talk **to** someone.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "That's the job I applied ",
          after: ".",
          answer: "for",
          hint: HINT,
          explanation: "Isso! apply for a job.",
          correction: "A resposta é **for**. apply for a job.",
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
            ["the person I spoke to", "a pessoa com quem falei"],
            ["the city I live in", "a cidade em que moro"],
            ["the music I listen to", "a música que eu escuto"],
            ["the job I applied for", "a vaga para a qual me candidatei"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Preposição no final.",
          correction: "Esse par não combina. the person I spoke to = a pessoa com quem falei · the city I live in = a cidade em que moro · the music I listen to = a música que eu escuto · the job I applied for = a vaga para a qual me candidatei.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "This is the friend I told you about.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm277S5.mp3"),
          options: [
            "This is the friend I told you about.",
            "This is the friend I told you to.",
            "This is the friend I went out with.",
          ],
          correctAnswer: "This is the friend I told you about.",
          hint: "Escute about / to / with.",
          explanation: "Ótimo ouvido! “This is the friend I told you about.”",
          correction: "A frase é **This is the friend I told you about.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Esse é o hotel em que nós ficamos.",
          answer: ["This", "is", "the", "hotel", "we", "stayed", "at"],
          bank: [
            "This",
            "is",
            "the",
            "hotel",
            "we",
            "stayed",
            "at",
            "where",
            "in it",
          ],
          hint: HINT,
          explanation: "Perfeito! “This is the hotel we stayed at.” Preposição no final.",
          correction: "O certo é **This is the hotel we stayed at.** Preposição no final.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The chair you're sitting ",
          after: " is broken.",
          options: ["in", "on", "at"],
          correctAnswer: "on",
          hint: HINT,
          explanation: "Isso aí! sit on a chair.",
          correction: "Quase! sit **on** a chair.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Is this the bag you were looking ",
          after: "?",
          answer: "for",
          hint: HINT,
          explanation: "Isso! look for.",
          correction: "A resposta é **for**. look for.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The people we went to the beach with were really nice.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm277S9.mp3"),
          options: [
            "The people we went to the park with were really nice.",
            "The people we went to the beach with were really funny.",
            "The people we went to the beach with were really nice.",
          ],
          correctAnswer: "The people we went to the beach with were really nice.",
          hint: "Escute beach / park e nice / funny.",
          explanation: "Ótimo ouvido! “The people we went to the beach with were really nice.”",
          correction: "A frase é **The people we went to the beach with were really nice.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That's the team I play ",
          after: ".",
          options: ["at", "for", "on to"],
          correctAnswer: "for",
          hint: HINT,
          explanation: "Isso aí! play for a team. Lição completa! 🎉",
          correction: "Quase! play **for** a team.",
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

import createLessonScreen from "../../LessonScreen";

// Articles: advanced uses (B1-B2), aula 1 (A / an: first mention, jobs): primeira menção e profissões.
// Set 30 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**a / an = primeira vez que falamos de algo, ou profissão**: I saw a dog. She's an engineer. (Em inglês o artigo é obrigatório com profissão!) an antes de som de vogal: an hour, an umbrella.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's ",
          after: " engineer.",
          options: ["a", "an", "(sem artigo)"],
          correctAnswer: "an",
          hint: HINT,
          explanation: "Isso aí! Profissão + som de vogal → an.",
          correction: "Quase! Profissão + som de vogal → **an**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My brother is ",
          after: " nurse.",
          options: ["a", "(sem artigo)", "the"],
          correctAnswer: "a",
          hint: HINT,
          explanation: "Isso aí! Profissão → a nurse.",
          correction: "Quase! Profissão → **a** nurse.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I waited for ",
          after: " hour. (artigo)",
          answer: "an",
          hint: HINT,
          explanation: "Isso! Som de vogal (hour) → an.",
          correction: "A resposta é **an**. Som de vogal (hour) → an.",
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
            ["a university", "som de iu → a"],
            ["an hour", "h mudo → an"],
            ["She's a doctor.", "Ela é médica."],
            ["He's an actor.", "Ele é ator."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a phrase, then its match.",
          hint: HINT,
          explanation: "Mandou bem! A × an.",
          correction: "Esse par não combina. a university = som de iu → a · an hour = h mudo → an · She's a doctor. = Ela é médica. · He's an actor. = Ele é ator..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I saw an alligator in the lake.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm313S5.mp3"),
          options: [
            "I saw the alligator in the lake.",
            "I saw an alligator in the lake.",
            "I saw an alligator in the river.",
          ],
          correctAnswer: "I saw an alligator in the lake.",
          hint: "Escute an / the e lake / river.",
          explanation: "Ótimo ouvido! “I saw an alligator in the lake.”",
          correction: "A frase é **I saw an alligator in the lake.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Meu pai é piloto.",
          answer: ["My", "father", "is", "a", "pilot"],
          bank: ["My", "father", "is", "a", "pilot", "the", "an"],
          hint: HINT,
          explanation: "Perfeito! “My father is a pilot.” Profissão → a.",
          correction: "O certo é **My father is a pilot.** Profissão → a.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We stayed in ",
          after: " amazing hotel in Miami.",
          options: ["a", "the", "an"],
          correctAnswer: "an",
          hint: HINT,
          explanation: "Isso aí! Primeira menção + vogal → an.",
          correction: "Quase! Primeira menção + vogal → **an**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Is there ",
          after: " pharmacy near here? (artigo)",
          answer: "a",
          hint: HINT,
          explanation: "Isso! Primeira menção → a.",
          correction: "A resposta é **a**. Primeira menção → a.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He wants to be a lawyer.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm313S9.mp3"),
          options: [
            "He wants to be a lawyer.",
            "He wants to be lawyer.",
            "He wants to be a dentist.",
          ],
          correctAnswer: "He wants to be a lawyer.",
          hint: "Escute a lawyer / lawyer e lawyer / dentist.",
          explanation: "Ótimo ouvido! “He wants to be a lawyer.”",
          correction: "A frase é **He wants to be a lawyer.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She works as ",
          after: " tour guide in Orlando.",
          options: ["a", "the", "(sem artigo)"],
          correctAnswer: "a",
          hint: HINT,
          explanation: "Isso aí! Profissão → a. Lição completa! 🎉",
          correction: "Quase! Profissão → **a**.",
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

import createLessonScreen from "../../LessonScreen";

// SET 15 (B1-B2), aula 6 (Would have): o que teria acontecido.
// Set 15 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "would have + particípio = teria feito (numa situação imaginada): I would have helped you, but you didn't ask.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " helped you, but you didn't ask.",
          options: ["would have", "would", "will have"],
          correctAnswer: "would have",
          hint: HINT,
          explanation: "Isso aí! Teria ajudado → would have helped.",
          correction: "Quase! Teria ajudado → **would have** helped.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She ",
          after: " loved the party. It's a pity she wasn't there.",
          options: ["would", "would have", "will"],
          correctAnswer: "would have",
          hint: HINT,
          explanation: "Isso aí! Teria adorado → would have loved.",
          correction: "Quase! Teria adorado → **would have** loved.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I would have ",
          after: " (come), but I was ill.",
          answer: "come",
          hint: HINT,
          explanation: "Isso! would have + come.",
          correction: "A resposta é **come**. would have + come.",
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
            ["I would have helped.", "Eu teria ajudado."],
            ["She would have loved it.", "Ela teria adorado."],
            ["We wouldn't have known.", "Nós não teríamos sabido."],
            ["You would have liked him.", "Você teria gostado dele."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Would have.",
          correction: "Esse par não combina. I would have helped. = Eu teria ajudado. · She would have loved it. = Ela teria adorado. · We wouldn't have known. = Nós não teríamos sabido. · You would have liked him. = Você teria gostado dele..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I would have called you, but my phone died.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm217S5.mp3"),
          options: [
            "I should have called you, but my phone died.",
            "I would have called you, but I forgot.",
            "I would have called you, but my phone died.",
          ],
          correctAnswer: "I would have called you, but my phone died.",
          hint: "Escute would / should e o motivo.",
          explanation: "Ótimo ouvido! “I would have called you, but my phone died.”",
          correction: "A frase é **I would have called you, but my phone died.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós teríamos ido à praia.",
          answer: ["We", "would", "have", "gone", "to", "the", "beach"],
          bank: [
            "We",
            "would",
            "have",
            "gone",
            "to",
            "the",
            "beach",
            "went",
            "will",
          ],
          hint: HINT,
          explanation: "Perfeito! “We would have gone to the beach.” would have + particípio.",
          correction: "O certo é **We would have gone to the beach.** would have + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " told you, but he didn't know.",
          options: ["would have", "will have", "would has"],
          correctAnswer: "would have",
          hint: HINT,
          explanation: "Isso aí! Teria contado → would have told.",
          correction: "Quase! Teria contado → **would have** told.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Without your help, I wouldn't have ",
          after: " (pass) the exam.",
          answer: "passed",
          hint: HINT,
          explanation: "Isso! wouldn't have + passed.",
          correction: "A resposta é **passed**. wouldn't have + passed.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You would have enjoyed the concert.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm217S9.mp3"),
          options: [
            "You wouldn't have enjoyed the concert.",
            "You would have enjoyed the concert.",
            "You would have enjoyed the film.",
          ],
          correctAnswer: "You would have enjoyed the concert.",
          hint: "Escute would / wouldn't e concert / film.",
          explanation: "Ótimo ouvido! “You would have enjoyed the concert.”",
          correction: "A frase é **You would have enjoyed the concert.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I didn't know it was your birthday. I ",
          after: " bought you a present!",
          options: ["would have", "would", "will have"],
          correctAnswer: "would have",
          hint: HINT,
          explanation: "Isso aí! Teria comprado → would have bought. Lição completa! 🎉",
          correction: "Quase! Teria comprado → **would have** bought.",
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

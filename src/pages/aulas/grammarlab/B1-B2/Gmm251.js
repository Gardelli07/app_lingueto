import createLessonScreen from "../../LessonScreen";

// SET 20 (B1-B2), aula 6 (Passive in everyday signs): avisos e notícias.
// Set 20 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Avisos e notícias usam muito a passiva**: Dogs are not allowed. Smoking is prohibited. Two men were arrested. Breakfast is included.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Dogs ",
          after: " not allowed.",
          options: ["is", "do", "are"],
          correctAnswer: "are",
          hint: HINT,
          explanation: "Isso aí! Aviso → Dogs are not allowed.",
          correction: "Quase! Aviso → Dogs **are** not allowed.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Smoking ",
          after: " prohibited in this area.",
          options: ["is", "are", "was being"],
          correctAnswer: "is",
          hint: HINT,
          explanation: "Isso aí! Aviso → is prohibited.",
          correction: "Quase! Aviso → **is** prohibited.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Two men were ",
          after: " (arrest) last night.",
          answer: "arrested",
          hint: HINT,
          explanation: "Isso! were + arrested.",
          correction: "A resposta é **arrested**. were + arrested.",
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
            ["Breakfast is included.", "Café da manhã incluso."],
            ["Parking is not allowed.", "Proibido estacionar."],
            ["Tips are appreciated.", "Gorjetas são bem-vindas."],
            ["Credit cards are accepted.", "Aceitamos cartão."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Avisos.",
          correction: "Esse par não combina. Breakfast is included. = Café da manhã incluso. · Parking is not allowed. = Proibido estacionar. · Tips are appreciated. = Gorjetas são bem-vindas. · Credit cards are accepted. = Aceitamos cartão..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Two people were injured in the accident.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm251S5.mp3"),
          options: [
            "Two people were killed in the accident.",
            "Two people were injured in the accident.",
            "Ten people were injured in the accident.",
          ],
          correctAnswer: "Two people were injured in the accident.",
          hint: "Escute injured / killed e two / ten.",
          explanation: "Ótimo ouvido! “Two people were injured in the accident.”",
          correction: "A frase é **Two people were injured in the accident.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Proibido nadar depois das seis.",
          answer: ["Swimming", "is", "not", "allowed", "after", "six"],
          bank: [
            "Swimming",
            "is",
            "not",
            "allowed",
            "after",
            "six",
            "are",
            "allow",
          ],
          hint: HINT,
          explanation: "Perfeito! “Swimming is not allowed after six.” Aviso → is not allowed.",
          correction: "O certo é **Swimming is not allowed after six.** Aviso → is not allowed.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Hurricane warnings ",
          after: " for the Florida Keys yesterday.",
          options: ["issued", "was issued", "were issued"],
          correctAnswer: "were issued",
          hint: HINT,
          explanation: "Isso aí! Notícia → were issued.",
          correction: "Quase! Notícia → **were issued**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "This area is ",
          after: " (monitor) by cameras.",
          answer: "monitored",
          hint: HINT,
          explanation: "Isso! is + monitored.",
          correction: "A resposta é **monitored**. is + monitored.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The beach was closed because of sharks.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm251S9.mp3"),
          options: [
            "The beach was closed because of sharks.",
            "The beach was closed because of the storm.",
            "The park was closed because of sharks.",
          ],
          correctAnswer: "The beach was closed because of sharks.",
          hint: "Escute sharks / storm e beach / park.",
          explanation: "Ótimo ouvido! “The beach was closed because of sharks.”",
          correction: "A frase é **The beach was closed because of sharks.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Children under 12 ",
          after: " to enter alone.",
          options: ["is not allowed", "are not allowed", "don't allowed"],
          correctAnswer: "are not allowed",
          hint: HINT,
          explanation: "Isso aí! Plural → are not allowed. Lição completa! 🎉",
          correction: "Quase! Plural → **are not allowed**.",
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

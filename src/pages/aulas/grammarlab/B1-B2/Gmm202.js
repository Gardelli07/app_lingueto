import createLessonScreen from "../../LessonScreen";

// Obligation & advice (B1-B2), aula 4 (Should / ought to): conselho.
// Set 13 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**should / ought to + verbo = conselho, o que é bom fazer**: You should see a doctor. Negativa: shouldn't.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You look sick. You ",
          after: " see a doctor.",
          options: ["should", "should to", "ought"],
          correctAnswer: "should",
          hint: HINT,
          explanation: "Isso aí! Conselho → should.",
          correction: "Quase! Conselho → **should**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " eat so much sugar.",
          options: ["oughtn't", "shouldn't", "don't should"],
          correctAnswer: "shouldn't",
          hint: HINT,
          explanation: "Isso aí! Conselho negativo → shouldn't.",
          correction: "Quase! Conselho negativo → **shouldn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You ought ",
          after: " (to) save some money.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! ought to + verbo.",
          correction: "A resposta é **to**. ought to + verbo.",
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
            ["You should rest.", "Você deveria descansar."],
            ["You shouldn't worry.", "Você não deveria se preocupar."],
            ["Should I call him?", "Devo ligar para ele?"],
            ["We ought to leave.", "Deveríamos ir embora."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Conselhos.",
          correction: "Esse par não combina. You should rest. = Você deveria descansar. · You shouldn't worry. = Você não deveria se preocupar. · Should I call him? = Devo ligar para ele? · We ought to leave. = Deveríamos ir embora..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You should try the fish here.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm202S5.mp3"),
          options: [
            "You shouldn't try the fish here.",
            "You should try the chicken here.",
            "You should try the fish here.",
          ],
          correctAnswer: "You should try the fish here.",
          hint: "Escute should / shouldn't e fish / chicken.",
          explanation: "Ótimo ouvido! “You should try the fish here.”",
          correction: "A frase é **You should try the fish here.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O que eu devo vestir?",
          answer: ["What", "should", "I", "wear"],
          bank: ["What", "should", "I", "wear", "to", "do"],
          hint: HINT,
          explanation: "Perfeito! “What should I wear?” Pedir conselho → What should I…?",
          correction: "O certo é **What should I wear?** Pedir conselho → What should I…?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " I buy the red one or the blue one?",
          options: ["Ought", "Must to", "Should"],
          correctAnswer: "Should",
          hint: HINT,
          explanation: "Isso aí! Pedir conselho → Should I…?",
          correction: "Quase! Pedir conselho → **Should** I…?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You shouldn't ",
          after: " (drink) coffee at night.",
          answer: "drink",
          hint: HINT,
          explanation: "Isso! shouldn't + drink.",
          correction: "A resposta é **drink**. shouldn't + drink.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Do you think I should apply for the job?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm202S9.mp3"),
          options: [
            "Do you think I should apply for the job?",
            "Do you think I should quit the job?",
            "Do you think you should apply for the job?",
          ],
          correctAnswer: "Do you think I should apply for the job?",
          hint: "Escute apply / quit e I / you.",
          explanation: "Ótimo ouvido! “Do you think I should apply for the job?”",
          correction: "A frase é **Do you think I should apply for the job?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's cold. You ",
          after: " take a jacket.",
          options: ["ought", "ought to", "should to"],
          correctAnswer: "ought to",
          hint: HINT,
          explanation: "Isso aí! Conselho → ought to. Lição completa! 🎉",
          correction: "Quase! Conselho → **ought to**.",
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

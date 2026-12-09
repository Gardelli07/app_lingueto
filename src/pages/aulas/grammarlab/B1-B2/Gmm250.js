import createLessonScreen from "../../LessonScreen";

// SET 20 (B1-B2), aula 5 (Active or passive?): foco na ação ou no resultado.
// Set 20 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Ativa**: foco em quem faz (Someone stole my bike). Passiva: foco no que aconteceu (My bike was stolen). Use a passiva quando quem fez não importa ou não se sabe.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Someone stole my bike. → My bike ",
          after: ".",
          options: ["stole", "is stealing", "was stolen"],
          correctAnswer: "was stolen",
          hint: HINT,
          explanation: "Isso aí! Passiva → was stolen.",
          correction: "Quase! Passiva → **was stolen**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "They clean the rooms every day. → The rooms ",
          after: " every day.",
          options: ["are cleaned", "clean", "were cleaned"],
          correctAnswer: "are cleaned",
          hint: HINT,
          explanation: "Isso aí! Presente → are cleaned.",
          correction: "Quase! Presente → **are cleaned**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "People speak Portuguese in Brazil. → Portuguese is ",
          after: " in Brazil.",
          answer: "spoken",
          hint: HINT,
          explanation: "Isso! is + spoken.",
          correction: "A resposta é **spoken**. is + spoken.",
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
            ["They built it in 1900.", "It was built in 1900."],
            ["Someone took my bag.", "My bag was taken."],
            ["They sell tickets here.", "Tickets are sold here."],
            ["The chef cooks the fish.", "The fish is cooked by the chef."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the active sentence, then the passive.",
          hint: HINT,
          explanation: "Mandou bem! Ativa → passiva.",
          correction: "Esse par não combina. They built it in 1900. = It was built in 1900. · Someone took my bag. = My bag was taken. · They sell tickets here. = Tickets are sold here. · The chef cooks the fish. = The fish is cooked by the chef..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "All the cookies were eaten.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm250S5.mp3"),
          options: [
            "All the cookies were eaten.",
            "We ate all the cookies.",
            "All the cookies were made.",
          ],
          correctAnswer: "All the cookies were eaten.",
          hint: "Escute were eaten / ate / were made.",
          explanation: "Ótimo ouvido! “All the cookies were eaten.”",
          correction: "A frase é **All the cookies were eaten.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Meu carro foi consertado ontem.",
          answer: ["My", "car", "was", "repaired", "yesterday"],
          bank: ["My", "car", "was", "repaired", "yesterday", "repaired it", "is"],
          hint: HINT,
          explanation: "Perfeito! “My car was repaired yesterday.” was + particípio.",
          correction: "O certo é **My car was repaired yesterday.** was + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Shakespeare ",
          after: " Romeo and Juliet. (ativa)",
          options: ["was written", "wrote", "is written"],
          correctAnswer: "wrote",
          hint: HINT,
          explanation: "Isso aí! Ativa → wrote.",
          correction: "Quase! Ativa → **wrote**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They will announce the winner. → The winner will be ",
          after: ".",
          answer: "announced",
          hint: HINT,
          explanation: "Isso! will be + announced.",
          correction: "A resposta é **announced**. will be + announced.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The police arrested the driver.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm250S9.mp3"),
          options: [
            "The driver was arrested.",
            "The police stopped the driver.",
            "The police arrested the driver.",
          ],
          correctAnswer: "The police arrested the driver.",
          hint: "Escute arrested / was arrested / stopped.",
          explanation: "Ótimo ouvido! “The police arrested the driver.”",
          correction: "A frase é **The police arrested the driver.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Our flight ",
          after: " because of the storm.",
          options: ["cancelled", "was cancelled", "were cancelled"],
          correctAnswer: "was cancelled",
          hint: HINT,
          explanation: "Isso aí! Passiva → was cancelled. Lição completa! 🎉",
          correction: "Quase! Passiva → **was cancelled**.",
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

import createLessonScreen from "../../LessonScreen";

// Gerunds & infinitives (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 26 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Depois de want, decide, hope, plan, promise, need, agree, learn, would like, afford use to + verbo: We decided to leave.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I enjoy ",
          after: " new places.",
          options: ["visiting", "to visit", "visit"],
          correctAnswer: "visiting",
          hint: "Depois de enjoy, avoid, finish, mind, suggest, keep, miss, practise, can't stand use -ing: I enjoy cooking. Would you mind opening the window?",
          explanation: "Isso aí! enjoy + -ing.",
          correction: "Quase! enjoy + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We want ",
          after: " Key West next year.",
          options: ["visiting", "to visit", "visit"],
          correctAnswer: "to visit",
          hint: HINT,
          explanation: "Isso aí! want + to.",
          correction: "Quase! want + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's interested in ",
          after: " photography.",
          options: ["learning", "learn", "to learn"],
          correctAnswer: "learning",
          hint: "Depois de preposição (in, at, of, about, before, after, without) o verbo vai com -ing: She's good at drawing. Before leaving, lock the door.",
          explanation: "Isso aí! in + -ing.",
          correction: "Quase! in + -ing.",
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
            ["enjoy", "+ -ing"],
            ["decide", "+ to"],
            ["interested in", "+ -ing (preposição)"],
            ["like", "+ -ing ou to"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a verb, then its pattern.",
          hint: "**-ing**: enjoy, avoid, finish, mind, preposições, sujeito · to: want, decide, hope, plan · os dois: like, start · muda: stop, remember, try, forget.",
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. enjoy = + -ing · decide = + to · interested in = + -ing (preposição) · like = + -ing ou to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Remember to bring your passport.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm291S5.mp3"),
          options: [
            "Remember bringing your passport.",
            "Remember to bring your passport.",
            "Remember to bring your ticket.",
          ],
          correctAnswer: "Remember to bring your passport.",
          hint: "Escute to bring / bringing e passport / ticket.",
          explanation: "Ótimo ouvido! “Remember to bring your passport.”",
          correction: "A frase é **Remember to bring your passport.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "",
          after: " (fish) is very popular in the Florida Keys.",
          answer: "Fishing",
          hint: "**Uma atividade como sujeito da frase vai com -ing**: Swimming is good for you. Learning English takes time.",
          explanation: "Isso! Sujeito → Fishing.",
          correction: "A resposta é **Fishing**. Sujeito → Fishing.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós decidimos ficar mais uma noite.",
          answer: ["We", "decided", "to", "stay", "one", "more", "night"],
          bank: [
            "We",
            "decided",
            "to",
            "stay",
            "one",
            "more",
            "night",
            "staying",
            "decide",
          ],
          hint: HINT,
          explanation: "Perfeito! “We decided to stay one more night.” decide + to.",
          correction: "O certo é **We decided to stay one more night.** decide + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He stopped ",
          after: " because his doctor told him to.",
          options: ["to drink", "drink", "drinking"],
          correctAnswer: "drinking",
          hint: "**Sentido muda**: stop + -ing = parar de fazer · stop + to = parar para fazer. remember + -ing = lembrar de algo feito · remember + to = lembrar de fazer. try + -ing = experimentar · try + to = tentar (esforço). forget + to = esquecer de fazer.",
          explanation: "Isso aí! Parar de → drinking.",
          correction: "Quase! Parar de → **drinking**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Would you mind turning off the TV?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm291S9.mp3"),
          options: [
            "Would you mind turning off the TV?",
            "Would you mind to turn off the TV?",
            "Would you mind turning on the TV?",
          ],
          correctAnswer: "Would you mind turning off the TV?",
          hint: "Escute turning / to turn e off / on.",
          explanation: "Ótimo ouvido! “Would you mind turning off the TV?”",
          correction: "A frase é **Would you mind turning off the TV?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I hope ",
          after: " (see) you in Miami!",
          answer: "to see",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! hope + to see. Set 26 completo! 🎉",
          correction: "A resposta é **to see**. hope + to see.",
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

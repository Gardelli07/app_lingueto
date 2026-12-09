import createLessonScreen from "../../LessonScreen";

// Gerunds & infinitives (B1-B2), aula 6 (Both, different meaning): remember, stop, try, forget.
// Set 26 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Sentido muda**: stop + -ing = parar de fazer · stop + to = parar para fazer. remember + -ing = lembrar de algo feito · remember + to = lembrar de fazer. try + -ing = experimentar · try + to = tentar (esforço). forget + to = esquecer de fazer.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I stopped ",
          after: " two years ago. I don't smoke now.",
          options: ["to smoke", "smoking", "smoke"],
          correctAnswer: "smoking",
          hint: HINT,
          explanation: "Isso aí! Parar de fazer → stopped smoking.",
          correction: "Quase! Parar de fazer → stopped **smoking**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We stopped ",
          after: " a photo of the sunset.",
          options: ["to take", "taking", "take"],
          correctAnswer: "to take",
          hint: HINT,
          explanation: "Isso aí! Parar para fazer → stopped to take.",
          correction: "Quase! Parar para fazer → stopped **to take**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Remember ",
          after: " the door when you leave!",
          options: ["to lock", "locking", "lock"],
          correctAnswer: "to lock",
          hint: HINT,
          explanation: "Isso aí! Lembrar de fazer → to lock.",
          correction: "Quase! Lembrar de fazer → **to lock**.",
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
            ["stop smoking", "parar de fumar"],
            ["stop to smoke", "parar para fumar"],
            ["remember to call", "lembrar de ligar"],
            ["remember calling", "lembrar que ligou"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Sentido diferente.",
          correction: "Esse par não combina. stop smoking = parar de fumar · stop to smoke = parar para fumar · remember to call = lembrar de ligar · remember calling = lembrar que ligou.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I remember visiting Disney when I was a kid.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm290S5.mp3"),
          options: [
            "I remember to visit Disney when I was a kid.",
            "I remember visiting Disney when I was a kid.",
            "I remember visiting Disney when I was a teenager.",
          ],
          correctAnswer: "I remember visiting Disney when I was a kid.",
          hint: "Escute visiting / to visit e kid / teenager.",
          explanation: "Ótimo ouvido! “I remember visiting Disney when I was a kid.”",
          correction: "A frase é **I remember visiting Disney when I was a kid.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Don't forget ",
          after: " (buy) milk on your way home.",
          answer: "to buy",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! forget + to buy.",
          correction: "A resposta é **to buy**. forget + to buy.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Tente beber mais água.",
          answer: ["Try", "drinking", "more", "water"],
          bank: ["Try", "drinking", "more", "water", "drink", "to"],
          hint: HINT,
          explanation: "Perfeito! “Try drinking more water.” try + -ing = experimentar.",
          correction: "O certo é **Try drinking more water.** try + -ing = experimentar.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I tried ",
          after: " the door, but it was locked.",
          options: ["opening", "open", "to open"],
          correctAnswer: "to open",
          hint: HINT,
          explanation: "Isso aí! Tentar (esforço) → to open.",
          correction: "Quase! Tentar (esforço) → **to open**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He stopped to buy some coffee.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm290S9.mp3"),
          options: [
            "He stopped buying coffee.",
            "He stopped to buy some water.",
            "He stopped to buy some coffee.",
          ],
          correctAnswer: "He stopped to buy some coffee.",
          hint: "Escute to buy / buying e coffee / water.",
          explanation: "Ótimo ouvido! “He stopped to buy some coffee.”",
          correction: "A frase é **He stopped to buy some coffee.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I will never forget ",
          after: " (see) the ocean for the first time. (-ing)",
          answer: "seeing",
          hint: HINT,
          explanation: "Isso! forget + seeing (memória). Lição completa! 🎉",
          correction: "A resposta é **seeing**. forget + seeing (memória).",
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

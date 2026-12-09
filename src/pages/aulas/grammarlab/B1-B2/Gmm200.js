import createLessonScreen from "../../LessonScreen";

// Obligation & advice (B1-B2), aula 2 (Have to / don't have to): obrigação externa × não é necessário.
// Set 13 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**have to / has to**: obrigação vinda de fora (regras, trabalho). don't / doesn't have to = não precisa (é opcional). Passado: had to.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " to wear a uniform at work.",
          options: ["have", "must", "has"],
          correctAnswer: "have",
          hint: HINT,
          explanation: "Isso aí! Regra do trabalho → have to.",
          correction: "Quase! Regra do trabalho → **have** to.",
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
          after: " to work on Saturdays. She's free.",
          options: ["hasn't", "don't have", "doesn't have"],
          correctAnswer: "doesn't have",
          hint: HINT,
          explanation: "Isso aí! Não precisa → doesn't have to.",
          correction: "Quase! Não precisa → **doesn't have** to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Yesterday I had ",
          after: " (to) get up at 5 a.m.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! Passado → had to.",
          correction: "A resposta é **to**. Passado → had to.",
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
            ["I have to work.", "Eu tenho que trabalhar."],
            ["She has to study.", "Ela tem que estudar."],
            ["We don't have to pay.", "Não precisamos pagar."],
            ["Did you have to wait?", "Você teve que esperar?"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Have to.",
          correction: "Esse par não combina. I have to work. = Eu tenho que trabalhar. · She has to study. = Ela tem que estudar. · We don't have to pay. = Não precisamos pagar. · Did you have to wait? = Você teve que esperar?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Do I have to fill in this form?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm200S5.mp3"),
          options: [
            "Do I have to sign this form?",
            "Do I have to fill in this form?",
            "Did I have to fill in this form?",
          ],
          correctAnswer: "Do I have to fill in this form?",
          hint: "Escute Do / Did e fill in / sign.",
          explanation: "Ótimo ouvido! “Do I have to fill in this form?”",
          correction: "A frase é **Do I have to fill in this form?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você não precisa vir amanhã.",
          answer: ["You", "don't", "have", "to", "come", "tomorrow"],
          bank: [
            "You",
            "don't",
            "have",
            "to",
            "come",
            "tomorrow",
            "mustn't",
            "has",
          ],
          hint: HINT,
          explanation: "Perfeito! “You don't have to come tomorrow.” Não necessário → don't have to.",
          correction: "O certo é **You don't have to come tomorrow.** Não necessário → don't have to.",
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
          after: " he have to travel a lot for work?",
          options: ["Has", "Does", "Do"],
          correctAnswer: "Does",
          hint: HINT,
          explanation: "Isso aí! Pergunta → Does he have to…?",
          correction: "Quase! Pergunta → **Does** he have to…?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We didn't ",
          after: " (have) to wait long.",
          answer: "have",
          hint: HINT,
          explanation: "Isso! didn't + have to.",
          correction: "A resposta é **have**. didn't + have to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She has to take the medicine twice a day.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm200S9.mp3"),
          options: [
            "She has to take the medicine twice a day.",
            "She has to take the medicine three times a day.",
            "She had to take the medicine twice a day.",
          ],
          correctAnswer: "She has to take the medicine twice a day.",
          hint: "Escute has / had e o número de vezes.",
          explanation: "Ótimo ouvido! “She has to take the medicine twice a day.”",
          correction: "A frase é **She has to take the medicine twice a day.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Tomorrow is a holiday, so I ",
          after: " go to work.",
          options: ["mustn't", "haven't", "don't have to"],
          correctAnswer: "don't have to",
          hint: HINT,
          explanation: "Isso aí! Não precisa → don't have to. Lição completa! 🎉",
          correction: "Quase! Não precisa → **don't have to**.",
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

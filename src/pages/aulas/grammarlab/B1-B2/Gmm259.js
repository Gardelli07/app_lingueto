import createLessonScreen from "../../LessonScreen";

// Passive in other tenses & have something done (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 21 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Passiva no present perfect**: has / have been + particípio: The meeting has been cancelled. Your order has been shipped.";
const HINT_2 =
  "**Futuro e modais na passiva**: will be / can be / must be / should be + particípio: The results will be announced tomorrow. This must be done today.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The hotel pool ",
          after: " cleaned. Please come back later.",
          options: ["is been", "is being", "has being"],
          correctAnswer: "is being",
          hint: "**Passiva no present continuous**: am / is / are being + particípio = está sendo feito agora: The road is being repaired.",
          explanation: "Isso aí! Agora → is being.",
          correction: "Quase! Agora → **is being**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The concert ",
          after: " cancelled.",
          options: ["has been", "have been", "has being"],
          correctAnswer: "has been",
          hint: HINT,
          explanation: "Isso aí! → has been.",
          correction: "Quase! → **has been**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The keys ",
          after: " be returned at reception.",
          options: ["are", "must to", "must"],
          correctAnswer: "must",
          hint: HINT_2,
          explanation: "Isso aí! → must be returned.",
          correction: "Quase! → **must** be returned.",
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
            ["is being done", "está sendo feito"],
            ["has been done", "foi feito"],
            ["will be done", "será feito"],
            ["had it done", "mandou fazer"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Revisão da passiva.",
          correction: "Esse par não combina. is being done = está sendo feito · has been done = foi feito · will be done = será feito · had it done = mandou fazer.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I had my teeth cleaned yesterday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm259S5.mp3"),
          options: [
            "I had my teeth cleaned yesterday.",
            "I cleaned my teeth yesterday.",
            "I had my teeth checked yesterday.",
          ],
          correctAnswer: "I had my teeth cleaned yesterday.",
          hint: "Escute a estrutura e cleaned / checked.",
          explanation: "Ótimo ouvido! “I had my teeth cleaned yesterday.”",
          correction: "A frase é **I had my teeth cleaned yesterday.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We need to get the air conditioning ",
          after: " (fix).",
          answer: "fixed",
          hint: "get + objeto + particípio = igual a have something done, mais informal: We need to get the car fixed. I got my nails done.",
          explanation: "Isso! get + fixed.",
          correction: "A resposta é **fixed**. get + fixed.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Dizem que o restaurante é excelente.",
          answer: [
            "It",
            "is",
            "said",
            "that",
            "the",
            "restaurant",
            "is",
            "excellent",
          ],
          bank: [
            "It",
            "is",
            "said",
            "that",
            "the",
            "restaurant",
            "is",
            "excellent",
            "says",
            "are",
          ],
          hint: "It is said / believed / thought / reported that… = dizem / acredita-se que…: It is said that the house is haunted.",
          explanation: "Perfeito! “It is said that the restaurant is excellent.” It is said that…",
          correction: "O certo é **It is said that the restaurant is excellent.** It is said that…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Your room ",
          after: " ready by 3 p.m.",
          options: ["will", "will be", "is being be"],
          correctAnswer: "will be",
          hint: HINT_2,
          explanation: "Isso aí! Futuro → will be.",
          correction: "Quase! Futuro → **will be**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "All flights to Miami have been cancelled because of the storm.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm259S9.mp3"),
          options: [
            "All flights to Miami have been delayed because of the storm.",
            "All flights to Tampa have been cancelled because of the storm.",
            "All flights to Miami have been cancelled because of the storm.",
          ],
          correctAnswer: "All flights to Miami have been cancelled because of the storm.",
          hint: "Escute cancelled / delayed e Miami / Tampa.",
          explanation: "Ótimo ouvido! “All flights to Miami have been cancelled because of the storm.”",
          correction: "A frase é **All flights to Miami have been cancelled because of the storm.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She is having her wedding dress ",
          after: " (make).",
          answer: "made",
          hint: "**have + objeto + particípio = pagar alguém para fazer**: I had my hair cut. (Não fui eu que cortei.) Tempos: I 'm having my car repaired. I had it done.",
          explanation: "Isso! having + dress + made. Set 21 completo! 🎉",
          correction: "A resposta é **made**. having + dress + made.",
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

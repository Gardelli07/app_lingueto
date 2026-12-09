import createLessonScreen from "../../LessonScreen";

// SET 14 (B1-B2), aula 6 (Review): mistura das aulas 1–5.
// Set 14 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "must + verbo = tenho quase certeza que sim (conclusão lógica): He worked all night. He must be tired. (= Ele deve estar cansado.)";
const HINT_2 =
  "**can't + verbo = tenho quase certeza que não**: That can't be true! (= Não pode ser verdade.) O contrário de must aqui é can't, não mustn't.";
const HINT_3 =
  "**might / may / could + verbo = talvez, é possível (uns 50%)**: She might be at home. Negativa: might not / may not (não use couldn't para 'talvez não').";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You've been travelling all day. You ",
          after: " be exhausted.",
          options: ["must", "can't", "mustn't"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Certeza que sim → must.",
          correction: "Quase! Certeza que sim → **must**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "That ",
          after: " be Sarah's phone. Hers is black, this one is white.",
          options: ["must", "can't", "might"],
          correctAnswer: "can't",
          hint: HINT_2,
          explanation: "Isso aí! Certeza que não → can't.",
          correction: "Quase! Certeza que não → **can't**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm not sure. The meeting ",
          after: " be cancelled.",
          options: ["must", "can't", "might"],
          correctAnswer: "might",
          hint: HINT_3,
          explanation: "Isso aí! Talvez → might.",
          correction: "Quase! Talvez → **might**.",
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
            ["It must be true.", "Deve ser verdade."],
            ["It can't be true.", "Não pode ser verdade."],
            ["It might be true.", "Talvez seja verdade."],
            ["It must be raining.", "Deve estar chovendo."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: "**Graus de certeza**: must (certeza que sim) · might / may / could (talvez) · can't (certeza que não).",
          explanation: "Mandou bem! Graus de certeza.",
          correction: "Esse par não combina. It must be true. = Deve ser verdade. · It can't be true. = Não pode ser verdade. · It might be true. = Talvez seja verdade. · It must be raining. = Deve estar chovendo..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She can't be at the office. It's closed today.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm211S5.mp3"),
          options: [
            "She can't be at the office. It's closed today.",
            "She must be at the office. It's open today.",
            "She might be at the office. It's closed today.",
          ],
          correctAnswer: "She can't be at the office. It's closed today.",
          hint: "Escute can't / must / might e closed / open.",
          explanation: "Ótimo ouvido! “She can't be at the office. It's closed today.”",
          correction: "A frase é **She can't be at the office. It's closed today.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Don't phone now. They might be ",
          after: " (eat) dinner.",
          answer: "eating",
          hint: "**Dedução sobre algo acontecendo agora**: must / might / can't + be + -ing: The lights are off. They must be sleeping.",
          explanation: "Isso! might be + eating.",
          correction: "A resposta é **eating**. might be + eating.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Pode ser que ele esteja no trânsito.",
          answer: ["He", "might", "be", "in", "traffic"],
          bank: ["He", "might", "be", "in", "traffic", "must", "is"],
          hint: HINT_3,
          explanation: "Perfeito! “He might be in traffic.” Talvez → might be.",
          correction: "O certo é **He might be in traffic.** Talvez → might be.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The car isn't here. Dad ",
          after: " be at the supermarket.",
          options: ["mustn't", "must", "can"],
          correctAnswer: "must",
          hint: HINT,
          explanation: "Isso aí! Conclusão lógica → must.",
          correction: "Quase! Conclusão lógica → **must**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He must be waiting for the bus.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm211S9.mp3"),
          options: [
            "He must be waiting for the bus.",
            "He might be waiting for the bus.",
            "He must be waiting for the train.",
          ],
          correctAnswer: "He must be waiting for the bus.",
          hint: "Escute must / might e bus / train.",
          explanation: "Ótimo ouvido! “He must be waiting for the bus.”",
          correction: "A frase é **He must be waiting for the bus.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "She has a big smile. She can ",
          after: " (not) be sad.",
          answer: "not",
          hint: HINT_2,
          explanation: "Isso! can not = can't. Set 14 completo! 🎉",
          correction: "A resposta é **not**. can not = can't.",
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

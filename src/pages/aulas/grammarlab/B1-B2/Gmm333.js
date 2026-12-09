import createLessonScreen from "../../LessonScreen";

// Linking words & connectors (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 32 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Motivo**: because + frase · because of + substantivo. Resultado: so (…, so…) · therefore (mais formal, = portanto).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " it was expensive, we bought it.",
          options: ["Although", "Despite", "However"],
          correctAnswer: "Although",
          hint: "but liga duas partes (…, but…). although / though + frase completa = embora: Although it was cold, we went out. though também vai no fim da frase (informal): It was cold. We went out, though.",
          explanation: "Isso aí! + frase → Although.",
          correction: "Quase! + frase → **Although**.",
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
          after: " the traffic, we arrived on time.",
          options: ["Despite", "Although", "Because"],
          correctAnswer: "Despite",
          hint: "despite / in spite of + substantivo ou -ing (nunca frase completa): Despite the rain, we had fun. In spite of being tired, she kept working.",
          explanation: "Isso aí! + substantivo → Despite.",
          correction: "Quase! + substantivo → **Despite**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It started to rain, ",
          after: " we went inside.",
          options: ["because", "so", "although"],
          correctAnswer: "so",
          hint: HINT,
          explanation: "Isso aí! Resultado → so.",
          correction: "Quase! Resultado → **so**.",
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
            ["although", "contraste + frase"],
            ["despite", "contraste + substantivo"],
            ["because of", "motivo + substantivo"],
            ["so that", "finalidade + sujeito"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its use.",
          hint: "**Contraste**: but, although, however, despite · Motivo/resultado: because, so · Finalidade: to, so that · Adição: also, in addition.",
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. although = contraste + frase · despite = contraste + substantivo · because of = motivo + substantivo · so that = finalidade + sujeito.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The park was closed because of the storm.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm333S5.mp3"),
          options: [
            "The park was closed despite the storm.",
            "The beach was closed because of the storm.",
            "The park was closed because of the storm.",
          ],
          correctAnswer: "The park was closed because of the storm.",
          hint: "Escute because of / despite e park / beach.",
          explanation: "Ótimo ouvido! “The park was closed because of the storm.”",
          correction: "A frase é **The park was closed because of the storm.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'm saving money ",
          after: " buy a car. (para)",
          answer: "to",
          hint: "**Finalidade**: to / in order to + verbo (I went to buy milk) · so that + sujeito + can/could/would: I left early so that I wouldn't be late.",
          explanation: "Isso! to buy.",
          correction: "A resposta é **to**. to buy.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "No entanto, nós nos divertimos muito.",
          answer: ["However,", "we", "had", "a", "lot", "of", "fun"],
          bank: [
            "However,",
            "we",
            "had",
            "a",
            "lot",
            "of",
            "fun",
            "Although",
            "Despite",
          ],
          hint: "However / Nevertheless = no entanto. Começam uma nova frase e vêm com vírgula: It was expensive. However, it was worth it.",
          explanation: "Perfeito! “However, we had a lot of fun.” However.",
          correction: "O certo é **However, we had a lot of fun.** However.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's smart. ",
          after: ", she's very kind.",
          options: ["However", "In addition", "Despite"],
          correctAnswer: "In addition",
          hint: "**Adição**: also · too · moreover / furthermore (formal) · in addition. Sequência: firstly · then · after that · finally.",
          explanation: "Isso aí! Adição → In addition.",
          correction: "Quase! Adição → **In addition**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Although I was nervous, the interview went well.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm333S9.mp3"),
          options: [
            "Because I was nervous, the interview went well.",
            "Although I was nervous, the interview went badly.",
            "Although I was nervous, the interview went well.",
          ],
          correctAnswer: "Although I was nervous, the interview went well.",
          hint: "Escute Although / Because e well / badly.",
          explanation: "Ótimo ouvido! “Although I was nervous, the interview went well.”",
          correction: "A frase é **Although I was nervous, the interview went well.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He got the job ",
          after: " of his experience.",
          answer: "because",
          hint: HINT,
          explanation: "Isso! because of. Set 32 completo! 🎉",
          correction: "A resposta é **because**. because of.",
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

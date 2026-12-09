import createLessonScreen from "../../LessonScreen";

// Articles: advanced uses (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 30 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**the = algo específico (os dois sabem qual) ou único**: The sun. The book on the table. Segunda menção: I saw a dog. The dog was huge.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My sister is ",
          after: " architect.",
          options: ["a", "(sem artigo)", "an"],
          correctAnswer: "an",
          hint: "**a / an = primeira vez que falamos de algo, ou profissão**: I saw a dog. She's an engineer. (Em inglês o artigo é obrigatório com profissão!) an antes de som de vogal: an hour, an umbrella.",
          explanation: "Isso aí! Profissão + vogal → an.",
          correction: "Quase! Profissão + vogal → **an**.",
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
          after: " moon looks huge tonight.",
          options: ["A", "(sem artigo)", "The"],
          correctAnswer: "The",
          hint: HINT,
          explanation: "Isso aí! Único → The.",
          correction: "Quase! Único → **The**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I love ",
          after: " Mexican food.",
          options: ["the", "(sem artigo)", "a"],
          correctAnswer: "(sem artigo)",
          hint: "**Sem artigo para falar em geral (plurais e incontáveis)**: Dogs are loyal. I love music. Coffee is expensive. (Em português usamos 'o/os', em inglês não!)",
          explanation: "Isso aí! Geral → sem artigo.",
          correction: "Quase! Geral → sem artigo.",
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
            ["a / an", "primeira menção"],
            ["the", "específico / único"],
            ["sem artigo", "geral"],
            ["by bus", "expressão fixa"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap an article, then its use.",
          hint: "a/an = primeira menção, profissão · the = específico, único · sem artigo = geral · lugares e expressões fixas.",
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. a / an = primeira menção · the = específico / único · sem artigo = geral · by bus = expressão fixa.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We took a boat to the Bahamas.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm319S5.mp3"),
          options: [
            "We took a boat to the Bahamas.",
            "We took the boat to the Bahamas.",
            "We took a plane to the Bahamas.",
          ],
          correctAnswer: "We took a boat to the Bahamas.",
          hint: "Escute a / the e boat / plane.",
          explanation: "Ótimo ouvido! “We took a boat to the Bahamas.”",
          correction: "A frase é **We took a boat to the Bahamas.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He goes to ",
          after: " every day at 7 a.m.",
          answer: "work",
          instruction: "Type the word for “trabalho”, without an article.",
          hint: "go to school / church / bed / work / prison / hospital sem the = pelo propósito (estudar, rezar, dormir…). the school / the hospital = o prédio: Mom went to the school to talk to the teacher.",
          explanation: "Isso! go to work.",
          correction: "A resposta é **work**. go to work.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu vou a pé para o trabalho.",
          answer: ["I", "go", "to", "work", "on", "foot"],
          bank: ["I", "go", "to", "work", "on", "foot", "the", "by"],
          hint: "**Expressões fixas**: by car / bus / plane (sem the) · at night · in the morning / afternoon / evening · on TV · at home · on foot · the radio · the cinema.",
          explanation: "Perfeito! “I go to work on foot.” on foot.",
          correction: "O certo é **I go to work on foot.** on foot.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Lake Okeechobee is the largest lake in ",
          after: " Florida.",
          options: ["the", "(sem artigo)", "a"],
          correctAnswer: "(sem artigo)",
          hint: "**the**: países com States/Kingdom/Republic (the USA, the UK), plurais (the Bahamas), rios, mares, oceanos, cadeias de montanhas (the Amazon, the Atlantic, the Andes). Sem the: maioria dos países, cidades, lagos e montanhas sozinhas (Brazil, Miami, Lake Okeechobee, Mount Everest).",
          explanation: "Isso aí! Estado → Florida.",
          correction: "Quase! Estado → Florida.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Cats sleep a lot during the day.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm319S9.mp3"),
          options: [
            "The cats sleep a lot during the day.",
            "Cats sleep a lot during the night.",
            "Cats sleep a lot during the day.",
          ],
          correctAnswer: "Cats sleep a lot during the day.",
          hint: "Escute Cats / The cats e day / night.",
          explanation: "Ótimo ouvido! “Cats sleep a lot during the day.”",
          correction: "A frase é **Cats sleep a lot during the day.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The Everglades are in ",
          after: " south of Florida. (artigo)",
          answer: "the",
          hint: HINT,
          explanation: "Isso! the south. Set 30 completo! 🎉",
          correction: "A resposta é **the**. the south.",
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

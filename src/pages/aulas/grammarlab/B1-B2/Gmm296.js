import createLessonScreen from "../../LessonScreen";

// Verb patterns (B1-B2), aula 5 (Help + someone + (to) verb): ajudar alguém a.
// Set 27 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "help + pessoa + verbo ou help + pessoa + to + verbo (os dois estão certos): Can you help me carry this? / help me to carry.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Can you help me ",
          after: " this box?",
          options: ["carrying", "carry", "carried"],
          correctAnswer: "carry",
          hint: HINT,
          explanation: "Isso aí! help + me + carry (ou to carry).",
          correction: "Quase! help + me + **carry** (ou to carry).",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She helped her son ",
          after: " his homework.",
          options: ["doing", "did", "to do"],
          correctAnswer: "to do",
          hint: HINT,
          explanation: "Isso aí! help + son + to do (ou do).",
          correction: "Quase! help + son + **to do** (ou do).",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "This app helps you ",
          after: " (learn) English.",
          answer: "learn",
          instruction: "Type the verb without to.",
          hint: HINT,
          explanation: "Isso! help + you + learn.",
          correction: "A resposta é **learn**. help + you + learn.",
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
            ["help me carry", "me ajudar a carregar"],
            ["help her find", "ajudar ela a encontrar"],
            ["help us choose", "nos ajudar a escolher"],
            ["help them move", "ajudar eles a se mudar"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Help + pessoa + verbo.",
          correction: "Esse par não combina. help me carry = me ajudar a carregar · help her find = ajudar ela a encontrar · help us choose = nos ajudar a escolher · help them move = ajudar eles a se mudar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Could you help me find my gate?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm296S5.mp3"),
          options: [
            "Could you help me find my gate?",
            "Could you help me find my seat?",
            "Could you help me to find my gate?",
          ],
          correctAnswer: "Could you help me find my gate?",
          hint: "Escute gate / seat e find / to find.",
          explanation: "Ótimo ouvido! “Could you help me find my gate?”",
          correction: "A frase é **Could you help me find my gate?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O guia nos ajudou a encontrar o hotel.",
          answer: ["The", "guide", "helped", "us", "find", "the", "hotel"],
          bank: [
            "The",
            "guide",
            "helped",
            "us",
            "find",
            "the",
            "hotel",
            "finding",
            "we",
          ],
          hint: HINT,
          explanation: "Perfeito! “The guide helped us find the hotel.” help + us + verbo.",
          correction: "O certo é **The guide helped us find the hotel.** help + us + verbo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Exercise helps you ",
          after: " better.",
          options: ["sleeping", "sleep", "slept"],
          correctAnswer: "sleep",
          hint: HINT,
          explanation: "Isso aí! help + you + sleep.",
          correction: "Quase! help + you + **sleep**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Can you help me ",
          after: " (choose) a gift?",
          answer: "choose",
          instruction: "Type the verb without to.",
          hint: HINT,
          explanation: "Isso! help + me + choose.",
          correction: "A resposta é **choose**. help + me + choose.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My friend helped me move to my new apartment.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm296S9.mp3"),
          options: [
            "My friend helped me move to my new house.",
            "My friend helped me paint my new apartment.",
            "My friend helped me move to my new apartment.",
          ],
          correctAnswer: "My friend helped me move to my new apartment.",
          hint: "Escute apartment / house e move / paint.",
          explanation: "Ótimo ouvido! “My friend helped me move to my new apartment.”",
          correction: "A frase é **My friend helped me move to my new apartment.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Thanks for helping me ",
          after: " the right bus.",
          options: ["catching", "to catch", "caught"],
          correctAnswer: "to catch",
          hint: HINT,
          explanation: "Isso aí! help + me + to catch. Lição completa! 🎉",
          correction: "Quase! help + me + **to catch**.",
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

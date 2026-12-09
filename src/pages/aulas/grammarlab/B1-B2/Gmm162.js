import createLessonScreen from "../../LessonScreen";

// Present perfect continuous (B1-B2), aula 4 (Visible results): explica algo que se vê agora.
// Set 7 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Resultado visível agora (cansado, molhado, sujo) → present perfect continuous explica: You've been running!";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You're all wet! Have you ",
          after: " swimming?",
          options: ["being", "been", "be"],
          correctAnswer: "been",
          hint: HINT,
          explanation: "Isso aí! Have you been swimming?",
          correction: "Quase! Have you + **been** + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Her eyes are red. She's been ",
          after: ".",
          options: ["cried", "cry", "crying"],
          correctAnswer: "crying",
          hint: HINT,
          explanation: "Mandou bem! Olhos vermelhos → she's been crying.",
          correction: "Quase! been + **crying**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'm so tired. I've been ",
          after: " (work) all day.",
          answer: "working",
          hint: HINT,
          explanation: "Isso! Cansado → I've been working.",
          correction: "A resposta é **working**.",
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
            ["You're out of breath.", "You've been running."],
            ["Your hands are dirty.", "You've been gardening."],
            ["The ground is wet.", "It's been raining."],
            ["He's tired.", "He's been working all day."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap what you see, then the explanation.",
          hint: HINT,
          explanation: "Perfeito! Resultado → explicação.",
          correction: "Esse par não combina. Sem fôlego → running · mãos sujas → gardening · chão molhado → raining · cansado → working.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The kitchen smells great. Have you been cooking?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm162S5.mp3"),
          options: [
            "The kitchen smells great. Have you been cooking?",
            "The kitchen looks great. Have you been cleaning?",
            "The kitchen smells great. Are you cooking?",
          ],
          correctAnswer: "The kitchen smells great. Have you been cooking?",
          hint: "Escute smells ou looks, e cooking ou cleaning.",
          explanation: "Ótimo ouvido! Cheiro bom → have you been cooking?",
          correction: "A frase é **The kitchen smells great. Have you been cooking?** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Por que você está tão sujo? O que você estava fazendo?",
          answer: ["What", "have", "you", "been", "doing"],
          bank: ["What", "have", "you", "been", "doing", "did", "done"],
          hint: HINT,
          explanation: "Muito bem! “What have you been doing?”",
          correction: "O certo é **What have you been doing?**",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "There's paint on your shirt. Have you been ",
          after: " the walls?",
          options: ["painted", "painting", "paint"],
          correctAnswer: "painting",
          hint: HINT,
          explanation: "Isso aí! Tinta na camisa → painting.",
          correction: "Quase! been + **painting**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The streets are wet. It's been ",
          after: " (rain).",
          answer: "raining",
          hint: HINT,
          explanation: "Isso! Ruas molhadas → raining.",
          correction: "A resposta é **raining**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Sorry I'm sweaty. I've been jogging.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm162S9.mp3"),
          options: [
            "Sorry I'm sweaty. I've been jogging.",
            "Sorry I'm sleepy. I've been jogging.",
            "Sorry I'm sweaty. I've been shopping.",
          ],
          correctAnswer: "Sorry I'm sweaty. I've been jogging.",
          hint: "Escute sweaty (suado) ou sleepy, e jogging ou shopping.",
          explanation: "Perfeito! Suado → jogging.",
          correction: "A frase é **Sorry I'm sweaty. I've been jogging.** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Your phone battery is dead. You've been ",
          after: " videos all day!",
          options: ["watched", "watch", "watching"],
          correctAnswer: "watching",
          hint: HINT,
          explanation: "Mandou bem! Bateria acabou → watching. Lição completa! 🎉",
          correction: "Quase lá! been + **watching**.",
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

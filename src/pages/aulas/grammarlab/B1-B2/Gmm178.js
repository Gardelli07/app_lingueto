import createLessonScreen from "../../LessonScreen";

// Narrative tenses (B1-B2), aula 6 (Review: tell the story): mistura das aulas 1–5.
// Set 9 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Past simple = eventos principais · past continuous = cenário / ação em andamento · past perfect = algo anterior · past perfect continuous = duração antes.";
const HINT_2 =
  "Para voltar no tempo e contar algo que aconteceu antes, use o past perfect: She realized she had forgotten her phone.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It ",
          after: " heavily that night.",
          options: ["had snowed", "snows", "was snowing"],
          correctAnswer: "was snowing",
          hint: "Para descrever o cenário de uma história (tempo, lugar, o que estava acontecendo), use o past continuous: The wind was blowing.",
          explanation: "Isso aí! Cenário → was snowing.",
          correction: "Quase! Cenário → **was snowing**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Suddenly, someone ",
          after: " on the door.",
          options: ["knocked", "was knocking", "had knocked"],
          correctAnswer: "knocked",
          hint: "Os eventos principais, um depois do outro, ficam no past simple: He opened the door, saw her and smiled.",
          explanation: "Isso aí! Evento → knocked.",
          correction: "Quase! Evento → **knocked**.",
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
            ["was waiting", "cenário"],
            ["opened", "evento"],
            ["had left", "antes"],
            ["suddenly", "conector"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its role in the story.",
          hint: HINT,
          explanation: "Mandou bem! Partes de uma história.",
          correction: "Esse par não combina. was waiting = cenário · opened = evento · had left = antes · suddenly = conector.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I didn't answer because I had ",
          after: " (fall) asleep.",
          answer: "fallen",
          hint: HINT_2,
          explanation: "Isso! fall → fell → fallen.",
          correction: "A resposta é **fallen**. fall → fell → fallen.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By the time I got there, she had already gone.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm178S5.mp3"),
          options: [
            "By the time I got there, she was already gone.",
            "By the time I got there, she had already gone.",
            "By the time I got home, she had already gone.",
          ],
          correctAnswer: "By the time I got there, she had already gone.",
          hint: "Escute had already gone e there / home.",
          explanation: "Ótimo ouvido! “By the time I got there, she had already gone.”",
          correction: "A frase é **By the time I got there, she had already gone.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela estava lendo quando ouviu um barulho.",
          answer: ["She", "was", "reading", "when", "she", "heard", "a", "noise"],
          bank: [
            "She",
            "was",
            "reading",
            "when",
            "she",
            "heard",
            "a",
            "noise",
            "hears",
            "read",
          ],
          hint: HINT,
          explanation: "Perfeito! “She was reading when she heard a noise.” Cenário + evento.",
          correction: "O certo é **She was reading when she heard a noise.** Cenário + evento.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We ",
          after: " for an hour when the taxi finally came.",
          options: ["had been waiting", "waited", "were waiting"],
          correctAnswer: "had been waiting",
          hint: HINT,
          explanation: "Isso aí! Duração antes → had been waiting.",
          correction: "Quase! Duração antes → **had been waiting**.",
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
          after: " (no fim), we laughed about it.",
          answer: "Eventually",
          hint: "**Conectores de história**: first, then, after that (sequência) · suddenly (de repente) · meanwhile (enquanto isso) · eventually / in the end (no fim).",
          explanation: "Isso! No fim → Eventually (ou In the end).",
          correction: "A resposta é **Eventually**. No fim → Eventually (ou In the end).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "While we were talking, the baby woke up.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm178S9.mp3"),
          options: [
            "While we were walking, the baby woke up.",
            "While we were talking, the baby woke up.",
            "While we were talking, the baby fell asleep.",
          ],
          correctAnswer: "While we were talking, the baby woke up.",
          hint: "Escute talking / walking e woke up / fell asleep.",
          explanation: "Ótimo ouvido! “While we were talking, the baby woke up.”",
          correction: "A frase é **While we were talking, the baby woke up.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When I checked my bag, I saw that my wallet ",
          after: ".",
          options: ["was disappearing", "disappeared", "had disappeared"],
          correctAnswer: "had disappeared",
          hint: HINT_2,
          explanation: "Isso aí! Sumiu antes → had disappeared. Set 9 completo! 🎉",
          correction: "Quase! Sumiu antes → **had disappeared**.",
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

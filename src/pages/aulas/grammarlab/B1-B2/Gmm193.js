import createLessonScreen from "../../LessonScreen";

// Ability & permission (B1-B2), aula 2 (Could / couldn't): habilidade no passado.
// Set 12 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**could / couldn't + verbo**: habilidade geral no passado. I could swim when I was five.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " swim when I was five.",
          options: ["can", "could to", "could"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! Habilidade no passado → could.",
          correction: "Quase! Habilidade no passado → **could**.",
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
          after: " read until she was seven.",
          options: ["couldn't", "can't", "didn't could"],
          correctAnswer: "couldn't",
          hint: HINT,
          explanation: "Isso aí! Negativa no passado → couldn't.",
          correction: "Quase! Negativa no passado → **couldn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "When I was young, I could ",
          after: " (run) very fast.",
          answer: "run",
          hint: HINT,
          explanation: "Isso! could + run.",
          correction: "A resposta é **run**. could + run.",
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
            ["I could dance.", "Eu sabia dançar."],
            ["He couldn't sleep.", "Ele não conseguia dormir."],
            ["Could you swim?", "Você sabia nadar?"],
            ["We couldn't see.", "Não conseguíamos ver."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Could = sabia / conseguia.",
          correction: "Esse par não combina. I could dance. = Eu sabia dançar. · He couldn't sleep. = Ele não conseguia dormir. · Could you swim? = Você sabia nadar? · We couldn't see. = Não conseguíamos ver..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I couldn't sleep last night.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm193S5.mp3"),
          options: [
            "I could sleep last night.",
            "I couldn't sleep last night.",
            "I couldn't sleep last week.",
          ],
          correctAnswer: "I couldn't sleep last night.",
          hint: "Escute couldn't / could e night / week.",
          explanation: "Ótimo ouvido! “I couldn't sleep last night.”",
          correction: "A frase é **I couldn't sleep last night.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu não conseguia entender a professora.",
          answer: ["I", "couldn't", "understand", "the", "teacher"],
          bank: [
            "I",
            "couldn't",
            "understand",
            "the",
            "teacher",
            "can't",
            "understood",
          ],
          hint: HINT,
          explanation: "Perfeito! “I couldn't understand the teacher.” couldn't + verbo base.",
          correction: "O certo é **I couldn't understand the teacher.** couldn't + verbo base.",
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
          after: " you speak English when you were a child?",
          options: ["Can", "Did", "Could"],
          correctAnswer: "Could",
          hint: HINT,
          explanation: "Isso aí! Could you…? (passado)",
          correction: "Quase! **Could** you…? (passado)",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We couldn't ",
          after: " (go) out because of the storm.",
          answer: "go",
          hint: HINT,
          explanation: "Isso! couldn't + go.",
          correction: "A resposta é **go**. couldn't + go.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "My grandfather could speak four languages.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm193S9.mp3"),
          options: [
            "My grandfather could speak four languages.",
            "My grandmother could speak four languages.",
            "My grandfather can speak four languages.",
          ],
          correctAnswer: "My grandfather could speak four languages.",
          hint: "Escute grandfather / grandmother e could / can.",
          explanation: "Ótimo ouvido! “My grandfather could speak four languages.”",
          correction: "A frase é **My grandfather could speak four languages.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It was so dark that I ",
          after: " see anything.",
          options: ["can't", "couldn't", "don't could"],
          correctAnswer: "couldn't",
          hint: HINT,
          explanation: "Isso aí! Passado → couldn't. Lição completa! 🎉",
          correction: "Quase! Passado → **couldn't**.",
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

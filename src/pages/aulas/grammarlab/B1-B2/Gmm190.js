import createLessonScreen from "../../LessonScreen";

// Future continuous & future perfect (B1-B2), aula 5 (Which future?): comparando as formas.
// Set 11 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Em andamento no momento → will be + -ing. Já concluído até o momento → will have + particípio. Decisão / previsão simples → will.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "At 6 p.m. tomorrow, I ",
          after: ". Call me after 7.",
          options: ["'ll have worked", "work", "'ll be working"],
          correctAnswer: "'ll be working",
          hint: HINT,
          explanation: "Isso aí! Em andamento às 6 → 'll be working.",
          correction: "Quase! Em andamento às 6 → **'ll be working**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "By 6 p.m. tomorrow, I ",
          after: " the presentation.",
          options: ["'ll have finished", "'ll be finishing", "finish"],
          correctAnswer: "'ll have finished",
          hint: HINT,
          explanation: "Isso aí! Concluído até as 6 → 'll have finished.",
          correction: "Quase! Concluído até as 6 → **'ll have finished**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I think it ",
          after: " (rain) tomorrow.",
          answer: "will rain",
          hint: HINT,
          explanation: "Isso! Previsão simples → will rain.",
          correction: "A resposta é **will rain**. Previsão simples → will rain.",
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
            ["I'll call you.", "decisão / promessa"],
            ["I'll be calling you.", "em andamento"],
            ["I'll have called you.", "concluído antes"],
            ["I'm calling you at 5.", "combinado"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its meaning.",
          hint: HINT,
          explanation: "Mandou bem! As formas do futuro.",
          correction: "Esse par não combina. I'll call you. = decisão / promessa · I'll be calling you. = em andamento · I'll have called you. = concluído antes · I'm calling you at 5. = combinado.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "This time next week, we'll be lying on a beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm190S5.mp3"),
          options: [
            "This time next week, we'll have left the beach.",
            "This time next week, we'll be lying on a beach.",
            "This time next month, we'll be lying on a beach.",
          ],
          correctAnswer: "This time next week, we'll be lying on a beach.",
          hint: "Escute be lying / have left e week / month.",
          explanation: "Ótimo ouvido! “This time next week, we'll be lying on a beach.”",
          correction: "A frase é **This time next week, we'll be lying on a beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Em 2030, eu vou ter morado aqui por dez anos.",
          answer: [
            "In",
            "2030",
            "I'll",
            "have",
            "lived",
            "here",
            "for",
            "ten",
            "years",
          ],
          bank: [
            "In",
            "2030",
            "I'll",
            "have",
            "lived",
            "here",
            "for",
            "ten",
            "years",
            "since",
            "living",
          ],
          hint: HINT,
          explanation: "Perfeito! “In 2030 I'll have lived here for ten years.” Concluído até 2030.",
          correction: "O certo é **In 2030 I'll have lived here for ten years.** Concluído até 2030.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't worry. I ",
          after: " you at the station.",
          options: ["'ll have met", "met", "'ll meet"],
          correctAnswer: "'ll meet",
          hint: HINT,
          explanation: "Isso aí! Promessa → 'll meet.",
          correction: "Quase! Promessa → **'ll meet**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "At midnight, we'll ",
          after: " (celebrate) the new year.",
          answer: "be celebrating",
          hint: HINT,
          explanation: "Isso! Em andamento à meia-noite → be celebrating.",
          correction: "A resposta é **be celebrating**. Em andamento à meia-noite → be celebrating.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Will you have finished by Friday?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm190S9.mp3"),
          options: [
            "Will you be finishing on Friday?",
            "Will you have finished by Friday?",
            "Will you have finished by Thursday?",
          ],
          correctAnswer: "Will you have finished by Friday?",
          hint: "Escute have finished / be finishing e Friday / Thursday.",
          explanation: "Ótimo ouvido! “Will you have finished by Friday?”",
          correction: "A frase é **Will you have finished by Friday?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When you wake up, I ",
          after: " already. I have an early flight.",
          options: ["'ll have left", "'ll leave", "'m leaving tomorrow"],
          correctAnswer: "'ll have left",
          hint: HINT,
          explanation: "Isso aí! Concluído antes de você acordar → 'll have left. Lição completa! 🎉",
          correction: "Quase! Concluído antes de você acordar → **'ll have left**.",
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

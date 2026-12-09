import createLessonScreen from "../../LessonScreen";

// Future forms (B1-B2), aula 4 (Present simple for timetables): horários fixos.
// Set 10 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Present simple para horários fixos (trens, voos, aulas, eventos): The train leaves at 9:15.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The train ",
          after: " at 9:15 tomorrow.",
          options: ["is leaving soon now", "left", "leaves"],
          correctAnswer: "leaves",
          hint: HINT,
          explanation: "Isso aí! Horário fixo → leaves.",
          correction: "Quase! Horário fixo → **leaves**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What time ",
          after: " the film start?",
          options: ["is", "does", "will"],
          correctAnswer: "does",
          hint: HINT,
          explanation: "Isso aí! Horário → What time does…?",
          correction: "Quase! Horário → What time **does**…?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "My flight ",
          after: " (arrive) at 6 p.m.",
          answer: "arrives",
          hint: HINT,
          explanation: "Isso! Horário do voo → arrives.",
          correction: "A resposta é **arrives**. Horário do voo → arrives.",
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
            ["departs", "parte / sai"],
            ["arrives", "chega"],
            ["opens", "abre"],
            ["closes", "fecha"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Verbos de horário.",
          correction: "Esse par não combina. departs = parte / sai · arrives = chega · opens = abre · closes = fecha.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The museum opens at ten and closes at six.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm182S5.mp3"),
          options: [
            "The museum opens at ten and closes at six.",
            "The museum opens at nine and closes at six.",
            "The museum opens at ten and closes at seven.",
          ],
          correctAnswer: "The museum opens at ten and closes at six.",
          hint: "Escute os números com atenção.",
          explanation: "Ótimo ouvido! “The museum opens at ten and closes at six.”",
          correction: "A frase é **The museum opens at ten and closes at six.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "A aula começa às oito.",
          answer: ["The", "class", "starts", "at", "eight"],
          bank: ["The", "class", "starts", "at", "eight", "start", "in"],
          hint: HINT,
          explanation: "Perfeito! “The class starts at eight.” Horário → present simple.",
          correction: "O certo é **The class starts at eight.** Horário → present simple.",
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
          after: " at 9 p.m. on Saturday.",
          options: ["begins", "is beginning now", "began"],
          correctAnswer: "begins",
          hint: HINT,
          explanation: "Isso aí! Horário do evento → begins.",
          correction: "Quase! Horário do evento → **begins**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "When ",
          after: " (do) the next bus leave?",
          answer: "does",
          hint: HINT,
          explanation: "Isso! When does…?",
          correction: "A resposta é **does**. When does…?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Our plane takes off at half past seven.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm182S9.mp3"),
          options: [
            "Our plane takes off at half past eleven.",
            "Our plane takes off at half past seven.",
            "Our plane lands at half past seven.",
          ],
          correctAnswer: "Our plane takes off at half past seven.",
          hint: "Escute takes off / lands e a hora.",
          explanation: "Ótimo ouvido! “Our plane takes off at half past seven.”",
          correction: "A frase é **Our plane takes off at half past seven.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Hurry up! The shop ",
          after: " in ten minutes.",
          options: ["closed", "is closing yesterday", "closes"],
          correctAnswer: "closes",
          hint: HINT,
          explanation: "Isso aí! Horário da loja → closes. Lição completa! 🎉",
          correction: "Quase! Horário da loja → **closes**.",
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

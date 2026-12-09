import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 4 (Future forms): Sets 10, 11.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**will**: decisão na hora, previsão, promessa. going to: plano, evidência. Present continuous: compromisso marcado. will be + -ing: em andamento no futuro. will have + particípio: terminado até um momento.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Look at those clouds! It ",
          after: " rain.",
          options: ["is going to", "will", "is raining"],
          correctAnswer: "is going to",
          hint: HINT,
          explanation: "Isso aí! Evidência → is going to.",
          correction: "Quase! Evidência → **is going to**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The phone is ringing. I ",
          after: " get it.",
          options: ["'ll", "'m going to", "get"],
          correctAnswer: "'ll",
          hint: HINT,
          explanation: "Isso aí! Decisão na hora → 'll.",
          correction: "Quase! Decisão na hora → **'ll**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "This time tomorrow, I will be ",
          after: " (fly) to Miami.",
          answer: "flying",
          hint: HINT,
          explanation: "Isso! will be flying.",
          correction: "A resposta é **flying**. will be flying.",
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
            ["I'll help you.", "decisão na hora"],
            ["I'm going to study.", "plano"],
            ["I'm meeting Tom at 5.", "compromisso marcado"],
            ["I'll have finished by 6.", "terminado até"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its use.",
          hint: HINT,
          explanation: "Mandou bem! Futuros.",
          correction: "Esse par não combina. I'll help you. = decisão na hora · I'm going to study. = plano · I'm meeting Tom at 5. = compromisso marcado · I'll have finished by 6. = terminado até.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By next year, I will have saved enough money.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm344S5.mp3"),
          options: [
            "By next year, I will save enough money.",
            "By next year, I will have saved enough money.",
            "By next month, I will have saved enough money.",
          ],
          correctAnswer: "By next year, I will have saved enough money.",
          hint: "Escute will have saved / will save e year / month.",
          explanation: "Ótimo ouvido! “By next year, I will have saved enough money.”",
          correction: "A frase é **By next year, I will have saved enough money.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu vou visitar minha avó amanhã.",
          answer: ["I'm", "visiting", "my", "grandmother", "tomorrow"],
          bank: [
            "I'm",
            "visiting",
            "my",
            "grandmother",
            "tomorrow",
            "visit",
            "will",
          ],
          hint: HINT,
          explanation: "Perfeito! “I'm visiting my grandmother tomorrow.” Compromisso → present continuous.",
          correction: "O certo é **I'm visiting my grandmother tomorrow.** Compromisso → present continuous.",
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
          after: " the train leave?",
          options: ["is", "will", "does"],
          correctAnswer: "does",
          hint: HINT,
          explanation: "Isso aí! Horário fixo → does.",
          correction: "Quase! Horário fixo → **does**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Don't worry, I ",
          after: " tell anyone.",
          answer: "will not",
          instruction: "A negative promise, without contractions.",
          hint: HINT,
          explanation: "Isso! will not.",
          correction: "A resposta é **will not**. will not.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I think the Heat will win tonight.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm344S9.mp3"),
          options: [
            "I think the Heat will win tonight.",
            "I think the Heat are going to lose tonight.",
            "I think the Heat will win tomorrow.",
          ],
          correctAnswer: "I think the Heat will win tonight.",
          hint: "Escute win / lose e tonight / tomorrow.",
          explanation: "Ótimo ouvido! “I think the Heat will win tonight.”",
          correction: "A frase é **I think the Heat will win tonight.** Use o botão 0.5× para ouvir de novo.",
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
          after: " a party on Saturday. Do you want to come?",
          options: ["have", "will have had", "are having"],
          correctAnswer: "are having",
          hint: HINT,
          explanation: "Isso aí! Plano marcado → are having. Lição completa! 🎉",
          correction: "Quase! Plano marcado → **are having**.",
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

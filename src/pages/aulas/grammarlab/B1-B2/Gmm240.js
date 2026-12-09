import createLessonScreen from "../../LessonScreen";

// SET 19 (B1-B2), aula 2 (Mixed: present → past): if + past simple, would have.
// Set 19 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Mixed (presente → passado)**: if + passado simples, would have + particípio — uma característica permanente que mudaria o passado: If I were braver, I would have said something.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " braver, I would have said something.",
          options: ["had been", "am", "were"],
          correctAnswer: "were",
          hint: HINT,
          explanation: "Isso aí! Característica permanente → were.",
          correction: "Quase! Característica permanente → **were**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If he spoke Spanish, he ",
          after: " the job in Madrid.",
          options: ["will get", "would have got", "had got"],
          correctAnswer: "would have got",
          hint: HINT,
          explanation: "Isso aí! Resultado no passado → would have got.",
          correction: "Quase! Resultado no passado → **would have got**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I were taller, I would have ",
          after: " (become) a basketball player.",
          answer: "become",
          hint: HINT,
          explanation: "Isso! would have + become.",
          correction: "A resposta é **become**. would have + become.",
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
            ["If I were more patient,", "I wouldn't have shouted."],
            ["If she weren't so shy,", "she would have spoken."],
            ["If he were a good driver,", "he wouldn't have crashed."],
            ["If I knew him well,", "I would have invited him."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Mixed: presente → passado.",
          correction: "Esse par não combina. If I were more patient, = I wouldn't have shouted. · If she weren't so shy, = she would have spoken. · If he were a good driver, = he wouldn't have crashed. · If I knew him well, = I would have invited him..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I weren't afraid of flying, I would have gone with you.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm240S5.mp3"),
          options: [
            "If I weren't afraid of flying, I would have gone with you.",
            "If I weren't afraid of flying, I would go with you.",
            "If I weren't afraid of driving, I would have gone with you.",
          ],
          correctAnswer: "If I weren't afraid of flying, I would have gone with you.",
          hint: "Escute would have gone / would go e flying / driving.",
          explanation: "Ótimo ouvido! “If I weren't afraid of flying, I would have gone with you.”",
          correction: "A frase é **If I weren't afraid of flying, I would have gone with you.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu fosse mais organizado, eu não teria perdido o voo.",
          answer: [
            "If",
            "I",
            "were",
            "more",
            "organized,",
            "I",
            "wouldn't",
            "have",
            "missed",
            "the",
            "flight",
          ],
          bank: [
            "If",
            "I",
            "were",
            "more",
            "organized,",
            "I",
            "wouldn't",
            "have",
            "missed",
            "the",
            "flight",
            "am",
            "won't",
          ],
          hint: HINT,
          explanation: "Perfeito! “If I were more organized, I wouldn't have missed the flight.” were…, wouldn't have…",
          correction: "O certo é **If I were more organized, I wouldn't have missed the flight.** were…, wouldn't have…",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If she ",
          after: " so busy, she would have come to the party.",
          options: ["hadn't been", "wasn't", "isn't"],
          correctAnswer: "wasn't",
          hint: HINT,
          explanation: "Isso aí! Característica atual → wasn't.",
          correction: "Quase! Característica atual → **wasn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you were a better friend, you ",
          after: " (help) me yesterday.",
          answer: "would have helped",
          instruction: "Use would have + the past participle.",
          hint: HINT,
          explanation: "Isso! would have helped.",
          correction: "A resposta é **would have helped**. would have helped.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If he were more careful, he wouldn't have broken it.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm240S9.mp3"),
          options: [
            "If he were more careful, he wouldn't break it.",
            "If he were less careful, he would have broken it.",
            "If he were more careful, he wouldn't have broken it.",
          ],
          correctAnswer: "If he were more careful, he wouldn't have broken it.",
          hint: "Escute os tempos e more / less.",
          explanation: "Ótimo ouvido! “If he were more careful, he wouldn't have broken it.”",
          correction: "A frase é **If he were more careful, he wouldn't have broken it.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I didn't love you, I ",
          after: " come all this way.",
          options: ["wouldn't", "wouldn't have", "won't"],
          correctAnswer: "wouldn't have",
          hint: HINT,
          explanation: "Isso aí! Passado → wouldn't have come. Lição completa! 🎉",
          correction: "Quase! Passado → **wouldn't have** come.",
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

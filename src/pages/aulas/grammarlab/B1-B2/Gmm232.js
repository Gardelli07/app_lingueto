import createLessonScreen from "../../LessonScreen";

// SET 17 (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 17 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pergunta**: What would you do if + passado? Resposta: I'd + verbo. Ex.: What would you do if you saw a ghost? — I'd run!";
const HINT_2 =
  "**First (real, possível)**: If I see him, I'll tell him. Second (imaginário, improvável): If I saw him, I'd tell him.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " rich, I'd travel the world.",
          options: ["am", "were", "will be"],
          correctAnswer: "were",
          hint: "Usamos o second conditional para coisas improváveis ou impossíveis agora: If I won the lottery, I'd buy a house. (mas provavelmente não vou ganhar)",
          explanation: "Isso aí! Imaginário → were.",
          correction: "Quase! Imaginário → **were**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I were you, I ",
          after: " sell the car.",
          options: ["wouldn't", "won't", "don't"],
          correctAnswer: "wouldn't",
          hint: "If I were you, I'd… = conselho (Se eu fosse você…). Com I / he / she use were: If I were you…",
          explanation: "Isso aí! Conselho → wouldn't.",
          correction: "Quase! Conselho → **wouldn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What ",
          after: " you do if you lost your phone?",
          options: ["will", "do", "would"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! Imaginário → would.",
          correction: "Quase! Imaginário → **would**.",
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
            ["If it rains,", "we'll stay in."],
            ["If I won,", "I'd celebrate."],
            ["If I were you,", "I'd rest."],
            ["If I had a car,", "I could drive."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT_2,
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. If it rains, = we'll stay in. · If I won, = I'd celebrate. · If I were you, = I'd rest. · If I had a car, = I could drive..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I were you, I'd take the job.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm232S5.mp3"),
          options: [
            "If I were you, I'd take the job.",
            "If I were you, I wouldn't take the job.",
            "If I was you, I'd leave the job.",
          ],
          correctAnswer: "If I were you, I'd take the job.",
          hint: "Escute I'd / I wouldn't e take / leave.",
          explanation: "Ótimo ouvido! “If I were you, I'd take the job.”",
          correction: "A frase é **If I were you, I'd take the job.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If they ",
          after: " (have) more money, they would buy a bigger house.",
          answer: "had",
          hint: "**Second conditional**: if + passado simples, would + verbo — situação imaginária: If I had more time, I would travel. 'd = would.",
          explanation: "Isso! if + had.",
          correction: "A resposta é **had**. if + had.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O que você faria se fosse eu?",
          answer: ["What", "would", "you", "do", "if", "you", "were", "me"],
          bank: [
            "What",
            "would",
            "you",
            "do",
            "if",
            "you",
            "were",
            "me",
            "will",
            "are",
          ],
          hint: HINT,
          explanation: "Perfeito! “What would you do if you were me?” What would you do if…?",
          correction: "O certo é **What would you do if you were me?** What would you do if…?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I see Paul tomorrow, I ",
          after: " him. (possível)",
          options: ["'d invite", "'ll invite", "invited"],
          correctAnswer: "'ll invite",
          hint: HINT_2,
          explanation: "Isso aí! Real → 'll invite.",
          correction: "Quase! Real → **'ll invite**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had wings, I could fly over the ocean.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm232S9.mp3"),
          options: [
            "If I had wings, I would fly over the ocean.",
            "If I had wings, I could fly over the city.",
            "If I had wings, I could fly over the ocean.",
          ],
          correctAnswer: "If I had wings, I could fly over the ocean.",
          hint: "Escute could / would e ocean / city.",
          explanation: "Ótimo ouvido! “If I had wings, I could fly over the ocean.”",
          correction: "A frase é **If I had wings, I could fly over the ocean.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you studied every day, you ",
          after: " (could) speak English very well.",
          answer: "could",
          instruction: "Type the modal verb.",
          hint: "**Na parte do resultado**: would (faria) · could (poderia, seria capaz) · might (talvez fizesse). If I had a car, I could drive you.",
          explanation: "Isso! could. Set 17 completo! 🎉",
          correction: "A resposta é **could**. could.",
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

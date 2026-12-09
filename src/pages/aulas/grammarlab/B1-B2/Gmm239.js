import createLessonScreen from "../../LessonScreen";

// SET 19 (B1-B2), aula 1 (Mixed: past → present): if + past perfect, would + verbo.
// Set 19 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Mixed (passado → presente)**: if + had + particípio, would + verbo (now) — uma mudança no passado mudaria o presente: If I had studied medicine, I would be a doctor now.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I had studied medicine, I ",
          after: " a doctor now.",
          options: ["would have been", "would be", "will be"],
          correctAnswer: "would be",
          hint: HINT,
          explanation: "Isso aí! Resultado agora → would be.",
          correction: "Quase! Resultado agora → **would be**.",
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
          after: " the train, she would be here now.",
          options: ["didn't miss", "doesn't miss", "hadn't missed"],
          correctAnswer: "hadn't missed",
          hint: HINT,
          explanation: "Isso aí! Passado → hadn't missed.",
          correction: "Quase! Passado → **hadn't missed**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I had taken that job, I ",
          after: " (live) in New York now.",
          answer: "would live",
          instruction: "Type the missing word. Use would.",
          hint: HINT,
          explanation: "Isso! would live now.",
          correction: "A resposta é **would live**. would live now.",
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
            ["If I had saved money,", "I would be rich now."],
            ["If she had married Tom,", "she would live in Texas now."],
            ["If I hadn't eaten so much,", "I wouldn't feel sick now."],
            ["If we had left earlier,", "we would be there now."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Mixed: passado → presente.",
          correction: "Esse par não combina. If I had saved money, = I would be rich now. · If she had married Tom, = she would live in Texas now. · If I hadn't eaten so much, = I wouldn't feel sick now. · If we had left earlier, = we would be there now..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had gone to bed early, I wouldn't be so tired now.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm239S5.mp3"),
          options: [
            "If I had gone to bed early, I wouldn't have been so tired.",
            "If I had gone to bed early, I wouldn't be so tired now.",
            "If I had gone to bed late, I would be so tired now.",
          ],
          correctAnswer: "If I had gone to bed early, I wouldn't be so tired now.",
          hint: "Escute wouldn't be now / wouldn't have been e early / late.",
          explanation: "Ótimo ouvido! “If I had gone to bed early, I wouldn't be so tired now.”",
          correction: "A frase é **If I had gone to bed early, I wouldn't be so tired now.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu tivesse aprendido inglês criança, eu seria fluente agora.",
          answer: [
            "If",
            "I",
            "had",
            "learned",
            "English",
            "as",
            "a",
            "child,",
            "I",
            "would",
            "be",
            "fluent",
            "now",
          ],
          bank: [
            "If",
            "I",
            "had",
            "learned",
            "English",
            "as",
            "a",
            "child,",
            "I",
            "would",
            "be",
            "fluent",
            "now",
            "will",
            "have",
          ],
          hint: HINT,
          explanation: "Perfeito! “If I had learned English as a child, I would be fluent now.” had + part., would be now.",
          correction: "O certo é **If I had learned English as a child, I would be fluent now.** had + part., would be now.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If he had listened to the doctor, he ",
          after: " healthier today.",
          options: ["would have been", "is", "would be"],
          correctAnswer: "would be",
          hint: HINT,
          explanation: "Isso aí! Hoje → would be.",
          correction: "Quase! Hoje → **would be**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If you ",
          after: " (not / lose) the map, we would know the way now.",
          answer: "had not lost",
          instruction: "Type it without contractions.",
          hint: HINT,
          explanation: "Isso! had not lost.",
          correction: "A resposta é **had not lost**. had not lost.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If they had won the game, they would be champions now.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm239S9.mp3"),
          options: [
            "If they had won the game, they would be champions now.",
            "If they had won the game, they would have been champions.",
            "If they had lost the game, they wouldn't be champions now.",
          ],
          correctAnswer: "If they had won the game, they would be champions now.",
          hint: "Escute com atenção os tempos.",
          explanation: "Ótimo ouvido! “If they had won the game, they would be champions now.”",
          correction: "A frase é **If they had won the game, they would be champions now.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " hungry now if I had eaten breakfast.",
          options: ["wouldn't be", "wouldn't have been", "won't be"],
          correctAnswer: "wouldn't be",
          hint: HINT,
          explanation: "Isso aí! Agora → wouldn't be. Lição completa! 🎉",
          correction: "Quase! Agora → **wouldn't be**.",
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

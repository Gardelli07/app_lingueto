import createLessonScreen from "../../LessonScreen";

// SET 19 (B1-B2), aula 6 (If only): versão mais forte de wish.
// Set 19 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**If only = mesma gramática de wish, mais forte/emocional**: If only I had more money! (presente) · If only I had listened! (passado)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If only I ",
          after: " to you!",
          options: ["listened", "had listened", "would listen"],
          correctAnswer: "had listened",
          hint: HINT,
          explanation: "Isso aí! Passado → had listened.",
          correction: "Quase! Passado → **had listened**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If only I ",
          after: " more money. (agora)",
          options: ["had", "have", "had had"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Presente → had.",
          correction: "Quase! Presente → **had**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If only it ",
          after: " (stop) raining!",
          answer: "would stop",
          instruction: "Type the missing word. Use would.",
          hint: HINT,
          explanation: "Isso! would stop.",
          correction: "A resposta é **would stop**. would stop.",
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
            ["If only I were younger!", "Ah, se eu fosse mais novo!"],
            ["If only I had known!", "Ah, se eu tivesse sabido!"],
            ["If only he would call!", "Ah, se ele ligasse!"],
            ["If only I could fly!", "Ah, se eu pudesse voar!"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! If only.",
          correction: "Esse par não combina. If only I were younger! = Ah, se eu fosse mais novo! · If only I had known! = Ah, se eu tivesse sabido! · If only he would call! = Ah, se ele ligasse! · If only I could fly! = Ah, se eu pudesse voar!.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If only I had more time!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm244S5.mp3"),
          options: [
            "If only I had more time!",
            "If only I had had more time!",
            "If only I had more money!",
          ],
          correctAnswer: "If only I had more time!",
          hint: "Escute had / had had e time / money.",
          explanation: "Ótimo ouvido! “If only I had more time!”",
          correction: "A frase é **If only I had more time!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ah, se eu tivesse comprado aquela casa!",
          answer: ["If", "only", "I", "had", "bought", "that", "house"],
          bank: [
            "If",
            "only",
            "I",
            "had",
            "bought",
            "that",
            "house",
            "buy",
            "would",
          ],
          hint: HINT,
          explanation: "Perfeito! “If only I had bought that house!” If only + had + part.",
          correction: "O certo é **If only I had bought that house!** If only + had + part.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If only she ",
          after: " here now. She would know what to do.",
          options: ["is", "had been", "were"],
          correctAnswer: "were",
          hint: HINT,
          explanation: "Isso aí! Agora → were.",
          correction: "Quase! Agora → **were**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If only I had not ",
          after: " (say) that!",
          answer: "said",
          hint: HINT,
          explanation: "Isso! had not said.",
          correction: "A resposta é **said**. had not said.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If only we had left five minutes earlier!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm244S9.mp3"),
          options: [
            "If only we had left ten minutes earlier!",
            "If only we had left five minutes earlier!",
            "If only we left five minutes earlier!",
          ],
          correctAnswer: "If only we had left five minutes earlier!",
          hint: "Escute five / ten e had left / left.",
          explanation: "Ótimo ouvido! “If only we had left five minutes earlier!”",
          correction: "A frase é **If only we had left five minutes earlier!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If only I ",
          after: " swim! I'd love to go snorkeling.",
          options: ["can", "could", "would"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! Presente → could. Lição completa! 🎉",
          correction: "Quase! Presente → **could**.",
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

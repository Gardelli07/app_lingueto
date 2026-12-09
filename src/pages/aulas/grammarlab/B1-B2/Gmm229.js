import createLessonScreen from "../../LessonScreen";

// SET 17 (B1-B2), aula 4 (Questions): What would you do if…?
// Set 17 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pergunta**: What would you do if + passado? Resposta: I'd + verbo. Ex.: What would you do if you saw a ghost? — I'd run!";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What ",
          after: " you do if you saw a ghost?",
          options: ["would", "will", "did"],
          correctAnswer: "would",
          hint: HINT,
          explanation: "Isso aí! Pergunta imaginária → would.",
          correction: "Quase! Pergunta imaginária → **would**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Where would you live if you ",
          after: " choose?",
          options: ["can", "could", "will"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! Depois do if → could.",
          correction: "Quase! Depois do if → **could**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "What would you do if you ",
          after: " (find) a wallet in the street?",
          answer: "found",
          hint: HINT,
          explanation: "Isso! if + found.",
          correction: "A resposta é **found**. if + found.",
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
            ["What would you do", "if you lost your job?"],
            ["Where would you go", "if you had a free week?"],
            ["Who would you call", "if you were in trouble?"],
            ["Would you move abroad", "if you had the chance?"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! Perguntas imaginárias.",
          correction: "Esse par não combina. What would you do = if you lost your job? · Where would you go = if you had a free week? · Who would you call = if you were in trouble? · Would you move abroad = if you had the chance?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "What would you do if you won a million dollars?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm229S5.mp3"),
          options: [
            "What will you do if you win a million dollars?",
            "What would you do if you won a million dollars?",
            "What would you buy if you won a million dollars?",
          ],
          correctAnswer: "What would you do if you won a million dollars?",
          hint: "Escute would / will e do / buy.",
          explanation: "Ótimo ouvido! “What would you do if you won a million dollars?”",
          correction: "A frase é **What would you do if you won a million dollars?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O que você diria para ele?",
          answer: ["What", "would", "you", "say", "to", "him"],
          bank: ["What", "would", "you", "say", "to", "him", "will", "said"],
          hint: HINT,
          explanation: "Perfeito! “What would you say to him?” What would you…?",
          correction: "O certo é **What would you say to him?** What would you…?",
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
          after: " you accept the job if they offered it?",
          options: ["Would", "Will", "Do"],
          correctAnswer: "Would",
          hint: HINT,
          explanation: "Isso aí! Pergunta imaginária → Would.",
          correction: "Quase! Pergunta imaginária → **Would**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Would you help me if I ",
          after: " (ask) you?",
          answer: "asked",
          hint: HINT,
          explanation: "Isso! if + asked.",
          correction: "A resposta é **asked**. if + asked.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Would you go to the party if he invited you?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm229S9.mp3"),
          options: [
            "Would you go to the party if she invited you?",
            "Will you go to the party if he invites you?",
            "Would you go to the party if he invited you?",
          ],
          correctAnswer: "Would you go to the party if he invited you?",
          hint: "Escute he / she e o tempo.",
          explanation: "Ótimo ouvido! “Would you go to the party if he invited you?”",
          correction: "A frase é **Would you go to the party if he invited you?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How would you feel if someone ",
          after: " your car?",
          options: ["stole", "steals", "will steal"],
          correctAnswer: "stole",
          hint: HINT,
          explanation: "Isso aí! Depois do if → stole. Lição completa! 🎉",
          correction: "Quase! Depois do if → **stole**.",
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

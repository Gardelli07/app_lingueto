import createLessonScreen from "../../LessonScreen";

// Question tags & indirect questions (B1-B2), aula 6 (Subject & object questions): Who called? × Who did you call?
// Set 33 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pergunta de sujeito (quem fez?)**: sem do/did: Who called you? What happened? Pergunta de objeto (quem recebeu?): com do/did: Who did you call?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Who ",
          after: " the window? (alguém quebrou)",
          options: ["broke", "did break", "did broke"],
          correctAnswer: "broke",
          hint: HINT,
          explanation: "Isso aí! Pergunta de sujeito → broke (sem did).",
          correction: "Quase! Pergunta de sujeito → **broke** (sem did).",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Who ",
          after: " you call last night?",
          options: ["do", "did", "—"],
          correctAnswer: "did",
          hint: HINT,
          explanation: "Isso aí! Pergunta de objeto → did.",
          correction: "Quase! Pergunta de objeto → **did**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "What ",
          after: " (happen) at the party? (passado, sujeito)",
          answer: "happened",
          hint: HINT,
          explanation: "Isso! What happened? (sem did)",
          correction: "A resposta é **happened**. What happened? (sem did)",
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
            ["Who called you?", "Quem te ligou?"],
            ["Who did you call?", "Para quem você ligou?"],
            ["What happened?", "O que aconteceu?"],
            ["What did you do?", "O que você fez?"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Sujeito × objeto.",
          correction: "Esse par não combina. Who called you? = Quem te ligou? · Who did you call? = Para quem você ligou? · What happened? = O que aconteceu? · What did you do? = O que você fez?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Who told you about the party?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm339S5.mp3"),
          options: [
            "Who did you tell about the party?",
            "Who told you about the trip?",
            "Who told you about the party?",
          ],
          correctAnswer: "Who told you about the party?",
          hint: "Escute a estrutura e party / trip.",
          explanation: "Ótimo ouvido! “Who told you about the party?”",
          correction: "A frase é **Who told you about the party?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Quem ganhou o jogo?",
          answer: ["Who", "won", "the", "game"],
          bank: ["Who", "won", "the", "game", "did", "win"],
          hint: HINT,
          explanation: "Perfeito! “Who won the game?” Sujeito → sem did.",
          correction: "O certo é **Who won the game?** Sujeito → sem did.",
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
          after: " you buy at the mall?",
          options: ["did", "were", "do"],
          correctAnswer: "did",
          hint: HINT,
          explanation: "Isso aí! Objeto → did.",
          correction: "Quase! Objeto → **did**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Who ",
          after: " (live) in that big house? (presente, sujeito)",
          answer: "lives",
          hint: HINT,
          explanation: "Isso! Who lives?",
          correction: "A resposta é **lives**. Who lives?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "What did you eat for lunch?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm339S9.mp3"),
          options: [
            "What ate you for lunch?",
            "What did you eat for lunch?",
            "What did you eat for dinner?",
          ],
          correctAnswer: "What did you eat for lunch?",
          hint: "Escute a estrutura e lunch / dinner.",
          explanation: "Ótimo ouvido! “What did you eat for lunch?”",
          correction: "A frase é **What did you eat for lunch?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Which team ",
          after: " the Super Bowl last year?",
          options: ["won", "did win", "did won"],
          correctAnswer: "won",
          hint: HINT,
          explanation: "Isso aí! Sujeito → won. Lição completa! 🎉",
          correction: "Quase! Sujeito → **won**.",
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

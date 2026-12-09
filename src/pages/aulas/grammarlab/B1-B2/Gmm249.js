import createLessonScreen from "../../LessonScreen";

// SET 20 (B1-B2), aula 4 (Negatives & questions): isn't / wasn't · Was it…?
// Set 20 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Negativa**: isn't / aren't / wasn't / weren't + particípio. Pergunta: inverta o verbo be: Was it built…? Where are they made?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When ",
          after: " the Eiffel Tower built?",
          options: ["did", "was", "is"],
          correctAnswer: "was",
          hint: HINT,
          explanation: "Isso aí! Pergunta passiva → was.",
          correction: "Quase! Pergunta passiva → **was**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Breakfast ",
          after: " included in the price.",
          options: ["doesn't", "not", "isn't"],
          correctAnswer: "isn't",
          hint: HINT,
          explanation: "Isso aí! Negativa → isn't included.",
          correction: "Quase! Negativa → **isn't** included.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Where ",
          after: " these shoes made? (presente, plural)",
          answer: "are",
          hint: HINT,
          explanation: "Isso! are.",
          correction: "A resposta é **are**. are.",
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
            ["Was it built?", "Foi construído?"],
            ["It wasn't sold.", "Não foi vendido."],
            ["Are they made here?", "São feitos aqui?"],
            ["It isn't used.", "Não é usado."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Negativas e perguntas.",
          correction: "Esse par não combina. Was it built? = Foi construído? · It wasn't sold. = Não foi vendido. · Are they made here? = São feitos aqui? · It isn't used. = Não é usado..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Were you invited to the party?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm249S5.mp3"),
          options: [
            "Was he invited to the party?",
            "Were you invited to the meeting?",
            "Were you invited to the party?",
          ],
          correctAnswer: "Were you invited to the party?",
          hint: "Escute were you / was he e party / meeting.",
          explanation: "Ótimo ouvido! “Were you invited to the party?”",
          correction: "A frase é **Were you invited to the party?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Quando esta casa foi construída?",
          answer: ["When", "was", "this", "house", "built"],
          bank: ["When", "was", "this", "house", "built", "did", "build"],
          hint: HINT,
          explanation: "Perfeito! “When was this house built?” When was… built?",
          correction: "O certo é **When was this house built?** When was… built?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The tickets ",
          after: " sold online. You have to buy them here.",
          options: ["don't", "aren't", "weren't be"],
          correctAnswer: "aren't",
          hint: HINT,
          explanation: "Isso aí! Negativa plural → aren't.",
          correction: "Quase! Negativa plural → **aren't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The thief ",
          after: " (not) caught.",
          answer: "was not",
          instruction: "Use the past of be + not, without contractions.",
          hint: HINT,
          explanation: "Isso! was not.",
          correction: "A resposta é **was not**. was not.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The package wasn't delivered yesterday.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm249S9.mp3"),
          options: [
            "The package wasn't delivered yesterday.",
            "The package was delivered yesterday.",
            "The package wasn't delivered today.",
          ],
          correctAnswer: "The package wasn't delivered yesterday.",
          hint: "Escute wasn't / was e yesterday / today.",
          explanation: "Ótimo ouvido! “The package wasn't delivered yesterday.”",
          correction: "A frase é **The package wasn't delivered yesterday.** Use o botão 0.5× para ouvir de novo.",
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
          after: " English spoken in your country?",
          options: ["Does", "Is", "Was it"],
          correctAnswer: "Is",
          hint: HINT,
          explanation: "Isso aí! Pergunta → Is English spoken…? Lição completa! 🎉",
          correction: "Quase! Pergunta → **Is** English spoken…?",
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

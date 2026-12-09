import createLessonScreen from "../../LessonScreen";

// Question tags & indirect questions (B1-B2), aula 2 (Question tags: negative → positive): is it? · do you?
// Set 33 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Frase negativa → tag positiva**: You don't like coffee, do you? It isn't far, is it? He can't swim, can he?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You don't like coffee, ",
          after: "?",
          options: ["don't you", "are you", "do you"],
          correctAnswer: "do you",
          hint: HINT,
          explanation: "Isso aí! don't → do you?",
          correction: "Quase! don't → **do you**?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It isn't far, ",
          after: "?",
          options: ["isn't it", "is it", "does it"],
          correctAnswer: "is it",
          hint: HINT,
          explanation: "Isso aí! isn't → is it?",
          correction: "Quase! isn't → **is it**?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He can't swim, ",
          after: " he?",
          answer: "can",
          hint: HINT,
          explanation: "Isso! can't → can he?",
          correction: "A resposta é **can**. can't → can he?",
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
            ["You aren't tired,", "are you?"],
            ["She doesn't smoke,", "does she?"],
            ["They didn't call,", "did they?"],
            ["We haven't met,", "have we?"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its question tag.",
          hint: HINT,
          explanation: "Mandou bem! Tags positivas.",
          correction: "Esse par não combina. You aren't tired, = are you? · She doesn't smoke, = does she? · They didn't call, = did they? · We haven't met, = have we?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You didn't forget the tickets, did you?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm335S5.mp3"),
          options: [
            "You didn't forget the tickets, didn't you?",
            "You didn't forget the passports, did you?",
            "You didn't forget the tickets, did you?",
          ],
          correctAnswer: "You didn't forget the tickets, did you?",
          hint: "Escute did / didn't e tickets / passports.",
          explanation: "Ótimo ouvido! “You didn't forget the tickets, did you?”",
          correction: "A frase é **You didn't forget the tickets, did you?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você não está bravo, está?",
          answer: ["You", "aren't", "angry,", "are", "you"],
          bank: ["You", "aren't", "angry,", "are", "you", "aren't you", "do"],
          hint: HINT,
          explanation: "Perfeito! “You aren't angry, are you?” aren't → are you?",
          correction: "O certo é **You aren't angry, are you?** aren't → are you?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She hasn't finished yet, ",
          after: "?",
          options: ["has she", "hasn't she", "did she"],
          correctAnswer: "has she",
          hint: HINT,
          explanation: "Isso aí! hasn't → has she?",
          correction: "Quase! hasn't → **has she**?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They won't be late, ",
          after: " they?",
          answer: "will",
          hint: HINT,
          explanation: "Isso! won't → will they?",
          correction: "A resposta é **will**. won't → will they?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "It doesn't rain much here, does it?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm335S9.mp3"),
          options: [
            "It doesn't rain much here, is it?",
            "It doesn't rain much here, does it?",
            "It doesn't snow much here, does it?",
          ],
          correctAnswer: "It doesn't rain much here, does it?",
          hint: "Escute does / is e rain / snow.",
          explanation: "Ótimo ouvido! “It doesn't rain much here, does it?”",
          correction: "A frase é **It doesn't rain much here, does it?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You weren't at home, ",
          after: "?",
          options: ["weren't you", "was you", "were you"],
          correctAnswer: "were you",
          hint: HINT,
          explanation: "Isso aí! weren't → were you? Lição completa! 🎉",
          correction: "Quase! weren't → **were you**?",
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

import createLessonScreen from "../../LessonScreen";

// Question tags & indirect questions (B1-B2), aula 3 (Special tags): I'm → aren't I? · Let's → shall we?
// Set 33 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Especiais**: I'm → aren't I? · Let's → shall we? · Imperativo → will you? (Close the door, will you?) · There is → isn't there?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Let's go to the beach, ",
          after: "?",
          options: ["shall we", "will we", "don't we"],
          correctAnswer: "shall we",
          hint: HINT,
          explanation: "Isso aí! Let's → shall we?",
          correction: "Quase! Let's → **shall we**?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm late, ",
          after: "?",
          options: ["amn't I", "isn't I", "aren't I"],
          correctAnswer: "aren't I",
          hint: HINT,
          explanation: "Isso aí! I'm → aren't I?",
          correction: "Quase! I'm → **aren't I**?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Close the door, ",
          after: " you? (imperativo)",
          answer: "will",
          hint: HINT,
          explanation: "Isso! Imperativo → will you?",
          correction: "A resposta é **will**. Imperativo → will you?",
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
            ["Let's eat,", "shall we?"],
            ["I'm right,", "aren't I?"],
            ["Pass the salt,", "will you?"],
            ["There's a problem,", "isn't there?"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its question tag.",
          hint: HINT,
          explanation: "Mandou bem! Tags especiais.",
          correction: "Esse par não combina. Let's eat, = shall we? · I'm right, = aren't I? · Pass the salt, = will you? · There's a problem, = isn't there?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Let's take a selfie, shall we?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm336S5.mp3"),
          options: [
            "Let's take a selfie, will we?",
            "Let's take a selfie, shall we?",
            "Let's take a picture, shall we?",
          ],
          correctAnswer: "Let's take a selfie, shall we?",
          hint: "Escute shall / will e selfie / picture.",
          explanation: "Ótimo ouvido! “Let's take a selfie, shall we?”",
          correction: "A frase é **Let's take a selfie, shall we?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Tem um banheiro aqui, não tem?",
          answer: ["There's", "a", "bathroom", "here,", "isn't", "there"],
          bank: ["There's", "a", "bathroom", "here,", "isn't", "there", "is", "it"],
          hint: HINT,
          explanation: "Perfeito! “There's a bathroom here, isn't there?” There's → isn't there?",
          correction: "O certo é **There's a bathroom here, isn't there?** There's → isn't there?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't be late, ",
          after: "?",
          options: ["will you", "do you", "are you"],
          correctAnswer: "will you",
          hint: HINT,
          explanation: "Isso aí! Imperativo → will you?",
          correction: "Quase! Imperativo → **will you**?",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Let's order pizza, ",
          after: " we?",
          answer: "shall",
          hint: HINT,
          explanation: "Isso! Let's → shall we?",
          correction: "A resposta é **shall**. Let's → shall we?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'm on the list, aren't I?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm336S9.mp3"),
          options: [
            "I'm on the list, am I?",
            "I'm on the team, aren't I?",
            "I'm on the list, aren't I?",
          ],
          correctAnswer: "I'm on the list, aren't I?",
          hint: "Escute aren't / am e list / team.",
          explanation: "Ótimo ouvido! “I'm on the list, aren't I?”",
          correction: "A frase é **I'm on the list, aren't I?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "There are no tickets left, ",
          after: "?",
          options: ["aren't there", "are there", "is there"],
          correctAnswer: "are there",
          hint: HINT,
          explanation: "Isso aí! Negativa (no) → are there? Lição completa! 🎉",
          correction: "Quase! Negativa (no) → **are there**?",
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

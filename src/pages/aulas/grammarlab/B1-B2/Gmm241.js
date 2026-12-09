import createLessonScreen from "../../LessonScreen";

// SET 19 (B1-B2), aula 3 (Wish + past simple): desejo sobre o presente.
// Set 19 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "I wish + passado simples = queria que o presente fosse diferente: I wish I had more free time. (Não tenho.) Com be: I wish I were…";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish I ",
          after: " more free time.",
          options: ["have", "will have", "had"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Presente → wish + had.",
          correction: "Quase! Presente → wish + **had**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish I ",
          after: " taller.",
          options: ["were", "am", "will be"],
          correctAnswer: "were",
          hint: HINT,
          explanation: "Isso aí! Com be → wish + were.",
          correction: "Quase! Com be → wish + **were**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I wish I ",
          after: " (can) speak French. (passado de can)",
          answer: "could",
          hint: HINT,
          explanation: "Isso! wish + could.",
          correction: "A resposta é **could**. wish + could.",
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
            ["I wish I had a car.", "Queria ter um carro."],
            ["I wish I lived in Florida.", "Queria morar na Flórida."],
            ["I wish I were rich.", "Queria ser rico."],
            ["I wish I could sing.", "Queria saber cantar."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Wish + passado.",
          correction: "Esse par não combina. I wish I had a car. = Queria ter um carro. · I wish I lived in Florida. = Queria morar na Flórida. · I wish I were rich. = Queria ser rico. · I wish I could sing. = Queria saber cantar..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I wish I lived closer to the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm241S5.mp3"),
          options: [
            "I wish I lived closer to the city.",
            "I wish I live closer to the beach.",
            "I wish I lived closer to the beach.",
          ],
          correctAnswer: "I wish I lived closer to the beach.",
          hint: "Escute beach / city e lived / live.",
          explanation: "Ótimo ouvido! “I wish I lived closer to the beach.”",
          correction: "A frase é **I wish I lived closer to the beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu queria não ter que trabalhar hoje.",
          answer: ["I", "wish", "I", "didn't", "have", "to", "work", "today"],
          bank: [
            "I",
            "wish",
            "I",
            "didn't",
            "have",
            "to",
            "work",
            "today",
            "don't",
            "will",
          ],
          hint: HINT,
          explanation: "Perfeito! “I wish I didn't have to work today.” wish + didn't have to.",
          correction: "O certo é **I wish I didn't have to work today.** wish + didn't have to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She wishes she ",
          after: " a bigger apartment.",
          options: ["had", "has", "would have"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! wish + had.",
          correction: "Quase! wish + **had**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I wish it ",
          after: " (be) summer. It's so cold!",
          answer: "were",
          hint: HINT,
          explanation: "Isso! wish + were.",
          correction: "A resposta é **were**. wish + were.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I wish I knew the answer.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm241S9.mp3"),
          options: [
            "I wish I know the answer.",
            "I wish I knew the answer.",
            "I wish I knew the address.",
          ],
          correctAnswer: "I wish I knew the answer.",
          hint: "Escute knew / know e answer / address.",
          explanation: "Ótimo ouvido! “I wish I knew the answer.”",
          correction: "A frase é **I wish I knew the answer.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wish my boss ",
          after: " so strict.",
          options: ["isn't", "won't be", "wasn't"],
          correctAnswer: "wasn't",
          hint: HINT,
          explanation: "Isso aí! wish + wasn't. Lição completa! 🎉",
          correction: "Quase! wish + **wasn't**.",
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

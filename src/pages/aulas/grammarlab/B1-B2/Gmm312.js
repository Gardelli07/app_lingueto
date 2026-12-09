import createLessonScreen from "../../LessonScreen";

// Quantifiers (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 29 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "many + contáveis (people, cars) · much + incontáveis (money, time, water) · a lot of + os dois. Na afirmativa prefira a lot of.";
const HINT_2 =
  "all (of) = todos · both (of) = os dois · neither of = nenhum dos dois · none of = nenhum (de 3+) · either = qualquer um dos dois.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How ",
          after: " sunscreen do we need?",
          options: ["much", "many", "few"],
          correctAnswer: "much",
          hint: HINT,
          explanation: "Isso aí! Incontável → much.",
          correction: "Quase! Incontável → **much**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I have ",
          after: " questions for you.",
          options: ["a little", "much", "a few"],
          correctAnswer: "a few",
          hint: "**a few + contáveis = alguns (positivo, suficiente)**: I have a few friends here. few = poucos (negativo, quase nenhum): Few people came.",
          explanation: "Isso aí! Contável → a few.",
          correction: "Quase! Contável → **a few**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "There's ",
          after: " ice cream left. Do you want some?",
          options: ["a few", "few", "a little"],
          correctAnswer: "a little",
          hint: "**a little + incontáveis = um pouco (positivo)**: There's a little milk left. little = pouco (negativo): There's little hope.",
          explanation: "Isso aí! Incontável positivo → a little.",
          correction: "Quase! Incontável positivo → **a little**.",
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
            ["many", "contáveis"],
            ["much", "incontáveis"],
            ["a few", "alguns"],
            ["a little", "um pouco"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a word, then its meaning.",
          hint: HINT,
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. many = contáveis · much = incontáveis · a few = alguns · a little = um pouco.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We have plenty of time before the flight.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm312S5.mp3"),
          options: [
            "We have plenty of time before the flight.",
            "We don't have enough time before the flight.",
            "We have plenty of time before the show.",
          ],
          correctAnswer: "We have plenty of time before the flight.",
          hint: "Escute plenty / enough e flight / show.",
          explanation: "Ótimo ouvido! “We have plenty of time before the flight.”",
          correction: "A frase é **We have plenty of time before the flight.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "There are too ",
          after: " people in the pool.",
          answer: "many",
          hint: "too much + incontáveis · too many + contáveis = demais (problema). not enough = não suficiente. too + adjetivo: too hot.",
          explanation: "Isso! too many.",
          correction: "A resposta é **many**. too many.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nenhum dos dois quer ir.",
          answer: ["Neither", "of", "them", "wants", "to", "go"],
          bank: ["Neither", "of", "them", "wants", "to", "go", "None", "Both"],
          hint: HINT_2,
          explanation: "Perfeito! “Neither of them wants to go.” Neither of them.",
          correction: "O certo é **Neither of them wants to go.** Neither of them.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Is the water warm ",
          after: " to swim?",
          options: ["plenty", "enough", "too"],
          correctAnswer: "enough",
          hint: "plenty of = mais que suficiente · lots of = muitos · enough = suficiente (antes do substantivo: enough time; depois do adjetivo: old enough).",
          explanation: "Isso aí! Adjetivo + enough.",
          correction: "Quase! Adjetivo + **enough**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Few people speak English in that town.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm312S9.mp3"),
          options: [
            "A few people speak English in that town.",
            "Few people speak Spanish in that town.",
            "Few people speak English in that town.",
          ],
          correctAnswer: "Few people speak English in that town.",
          hint: "Escute Few / A few e English / Spanish.",
          explanation: "Ótimo ouvido! “Few people speak English in that town.”",
          correction: "A frase é **Few people speak English in that town.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "",
          after: " of my sisters are married. (as duas)",
          answer: "Both",
          hint: HINT_2,
          explanation: "Isso! Both of. Set 29 completo! 🎉",
          correction: "A resposta é **Both**. Both of.",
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

import createLessonScreen from "../../LessonScreen";

// Past perfect (B1-B2), aula 6 (Past perfect continuous): had been + -ing.
// Set 8 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**had been + -ing**: duração de uma ação antes de outro momento no passado. She was tired because she had been running.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She was tired because she had been ",
          after: ".",
          options: ["run", "running", "ran"],
          correctAnswer: "running",
          hint: HINT,
          explanation: "Isso aí! had been + running.",
          correction: "Quase! had been + **running**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We ",
          after: " been waiting for an hour when the bus came.",
          options: ["have", "has", "had"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Antes de o ônibus chegar → had been.",
          correction: "Quase! Antes de o ônibus chegar → **had** been.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "His eyes were red. He had been ",
          after: " (cry).",
          answer: "crying",
          hint: HINT,
          explanation: "Isso! had been + crying.",
          correction: "A resposta é **crying**. had been + crying.",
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
            ["had been working", "estava trabalhando (até então)"],
            ["had worked", "tinha trabalhado"],
            ["was working", "estava trabalhando"],
            ["had been raining", "estava chovendo (antes)"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Formas do passado.",
          correction: "Esse par não combina. had been working = estava trabalhando (até então) · had worked = tinha trabalhado · was working = estava trabalhando · had been raining = estava chovendo (antes).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They had been talking for hours.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm171S5.mp3"),
          options: [
            "They had been talking for hours.",
            "They have been talking for hours.",
            "They had been walking for hours.",
          ],
          correctAnswer: "They had been talking for hours.",
          hint: "Escute had ou have, e talking ou walking.",
          explanation: "Ótimo ouvido! “They had been talking for hours.”",
          correction: "A frase é **They had been talking for hours.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O chão estava molhado porque tinha chovido.",
          answer: [
            "The",
            "ground",
            "was",
            "wet",
            "because",
            "it",
            "had",
            "been",
            "raining",
          ],
          bank: [
            "The",
            "ground",
            "was",
            "wet",
            "because",
            "it",
            "had",
            "been",
            "raining",
            "has",
            "rained",
          ],
          hint: HINT,
          explanation: "Perfeito! “The ground was wet because it had been raining.” Duração antes → had been raining.",
          correction: "O certo é **The ground was wet because it had been raining.** Duração antes → had been raining.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How long had you been ",
          after: " there before you moved?",
          options: ["living", "live", "lived"],
          correctAnswer: "living",
          hint: HINT,
          explanation: "Isso aí! had you been + living.",
          correction: "Quase! had you been + **living**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I had been ",
          after: " (study) all night, so I was exhausted.",
          answer: "studying",
          hint: HINT,
          explanation: "Isso! had been + studying.",
          correction: "A resposta é **studying**. had been + studying.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She had been working there for ten years.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm171S9.mp3"),
          options: [
            "She had been working there for two years.",
            "She has been working there for ten years.",
            "She had been working there for ten years.",
          ],
          correctAnswer: "She had been working there for ten years.",
          hint: "Escute had ou has, e o número de anos.",
          explanation: "Ótimo ouvido! “She had been working there for ten years.”",
          correction: "A frase é **She had been working there for ten years.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He was sweaty because he ",
          after: " in the gym.",
          options: ["has trained", "had been training", "trains"],
          correctAnswer: "had been training",
          hint: HINT,
          explanation: "Isso aí! Duração antes → had been training. Lição completa! 🎉",
          correction: "Quase! Duração antes → **had been training**.",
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

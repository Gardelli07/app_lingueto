import createLessonScreen from "../../LessonScreen";

// Reported questions & commands (B1-B2), aula 5 (Requests & advice): asked, advised, warned + to.
// Set 23 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Pedidos e conselhos**: asked (pediu) · advised (aconselhou) · warned (avisou) · reminded (lembrou) + pessoa + (not) to + verbo.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The doctor ",
          after: " me to rest for a few days.",
          options: ["said", "explained", "advised"],
          correctAnswer: "advised",
          hint: HINT,
          explanation: "Isso aí! Conselho → advised.",
          correction: "Quase! Conselho → **advised**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She ",
          after: " us not to go out alone at night.",
          options: ["warned", "said", "mentioned"],
          correctAnswer: "warned",
          hint: HINT,
          explanation: "Isso aí! Aviso de perigo → warned.",
          correction: "Quase! Aviso de perigo → **warned**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He reminded me to ",
          after: " (lock) the door.",
          answer: "lock",
          hint: HINT,
          explanation: "Isso! to + lock.",
          correction: "A resposta é **lock**. to + lock.",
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
            ["asked me to", "me pediu para"],
            ["advised me to", "me aconselhou a"],
            ["warned me not to", "me avisou para não"],
            ["reminded me to", "me lembrou de"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Pedidos e conselhos.",
          correction: "Esse par não combina. asked me to = me pediu para · advised me to = me aconselhou a · warned me not to = me avisou para não · reminded me to = me lembrou de.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The guide warned us not to touch the plants.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm270S5.mp3"),
          options: [
            "The guide advised us not to touch the plants.",
            "The guide warned us not to touch the animals.",
            "The guide warned us not to touch the plants.",
          ],
          correctAnswer: "The guide warned us not to touch the plants.",
          hint: "Escute warned / advised e plants / animals.",
          explanation: "Ótimo ouvido! “The guide warned us not to touch the plants.”",
          correction: "A frase é **The guide warned us not to touch the plants.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela me lembrou de levar protetor solar.",
          answer: ["She", "reminded", "me", "to", "bring", "sunscreen"],
          bank: [
            "She",
            "reminded",
            "me",
            "to",
            "bring",
            "sunscreen",
            "remembered",
            "bringing",
          ],
          hint: HINT,
          explanation: "Perfeito! “She reminded me to bring sunscreen.” reminded + pessoa + to.",
          correction: "O certo é **She reminded me to bring sunscreen.** reminded + pessoa + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My friend ",
          after: " me to try the Cuban sandwich.",
          options: ["advised", "said", "told that"],
          correctAnswer: "advised",
          hint: HINT,
          explanation: "Isso aí! Conselho → advised.",
          correction: "Quase! Conselho → **advised**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "The waiter asked us ",
          after: " wait a few minutes.",
          answer: "to",
          hint: HINT,
          explanation: "Isso! asked us to.",
          correction: "A resposta é **to**. asked us to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "They advised us to book the tickets online.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm270S9.mp3"),
          options: [
            "They asked us to book the tickets online.",
            "They advised us to book the tickets online.",
            "They advised us to buy the tickets online.",
          ],
          correctAnswer: "They advised us to book the tickets online.",
          hint: "Escute advised / asked e book / buy.",
          explanation: "Ótimo ouvido! “They advised us to book the tickets online.”",
          correction: "A frase é **They advised us to book the tickets online.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The pilot ",
          after: " the passengers to fasten their seatbelts.",
          options: ["said", "asked", "explained"],
          correctAnswer: "asked",
          hint: HINT,
          explanation: "Isso aí! Pedido → asked. Lição completa! 🎉",
          correction: "Quase! Pedido → **asked**.",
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

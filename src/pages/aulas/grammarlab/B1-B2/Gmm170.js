import createLessonScreen from "../../LessonScreen";

// Past perfect (B1-B2), aula 5 (Past simple or past perfect?): sequência × ação anterior.
// Set 8 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Uma ação depois da outra → past simple + past simple (When she arrived, I left). Uma ação antes da outra → past perfect (When she arrived, I had left).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When she arrived, we ",
          after: " dinner. (we ate after she arrived)",
          options: ["had", "had had", "have"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Uma ação depois da outra → past simple: had dinner.",
          correction: "Quase! Uma ação depois da outra → past simple: **had** dinner.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When she arrived, we ",
          after: " dinner. (we ate before she arrived)",
          options: ["had", "had had", "have"],
          correctAnswer: "had had",
          hint: HINT,
          explanation: "Isso aí! Comemos antes → had had.",
          correction: "Quase! Comemos antes → **had had**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I opened the door and ",
          after: " (see) a cat.",
          answer: "saw",
          hint: HINT,
          explanation: "Isso! Sequência → past simple: saw.",
          correction: "A resposta é **saw**. Sequência → past simple: saw.",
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
            ["I got up and had a shower.", "uma depois da outra"],
            ["I'd showered when he called.", "o banho foi antes"],
            ["She came in and sat down.", "sequência"],
            ["She'd sat down when I came in.", "ela já estava sentada"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Sequência × antes.",
          correction: "Esse par não combina. I got up and had a shower. = uma depois da outra · I'd showered when he called. = o banho foi antes · She came in and sat down. = sequência · She'd sat down when I came in. = ela já estava sentada.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "When I got to the station, the train had left.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm170S5.mp3"),
          options: [
            "When I got to the station, the train left.",
            "When I got to the airport, the plane had left.",
            "When I got to the station, the train had left.",
          ],
          correctAnswer: "When I got to the station, the train had left.",
          hint: "Escute had left ou left, e station ou airport.",
          explanation: "Ótimo ouvido! “When I got to the station, the train had left.”",
          correction: "A frase é **When I got to the station, the train had left.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela acordou, se vestiu e saiu.",
          answer: ["She", "woke", "up,", "got", "dressed", "and", "left"],
          bank: [
            "She",
            "woke",
            "up,",
            "got",
            "dressed",
            "and",
            "left",
            "had",
            "has",
          ],
          hint: HINT,
          explanation: "Perfeito! “She woke up, got dressed and left.” Sequência → past simple.",
          correction: "O certo é **She woke up, got dressed and left.** Sequência → past simple.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I couldn't get in because I ",
          after: " my key.",
          options: ["lost", "lose", "had lost"],
          correctAnswer: "had lost",
          hint: HINT,
          explanation: "Isso aí! Perdeu antes → had lost.",
          correction: "Quase! Perdeu antes → **had lost**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "First I finished my work, then I ",
          after: " (go) home.",
          answer: "went",
          hint: HINT,
          explanation: "Isso! Sequência (first, then) → went.",
          correction: "A resposta é **went**. Sequência (first, then) → went.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He told me he had seen the film.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm170S9.mp3"),
          options: [
            "He told me he had seen the film.",
            "He told me he saw the film.",
            "He told me he had seen the play.",
          ],
          correctAnswer: "He told me he had seen the film.",
          hint: "Escute had seen e film ou play.",
          explanation: "Ótimo ouvido! “He told me he had seen the film.”",
          correction: "A frase é **He told me he had seen the film.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "After he ",
          after: " his homework, he watched TV.",
          options: ["has done", "had done", "does"],
          correctAnswer: "had done",
          hint: HINT,
          explanation: "Isso aí! Depois de ter feito → had done. Lição completa! 🎉",
          correction: "Quase! Depois de ter feito → **had done**.",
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

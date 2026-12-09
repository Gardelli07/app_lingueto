import createLessonScreen from "../../LessonScreen";

// Narrative tenses (B1-B2), aula 1 (The four past tenses): past simple, continuous, perfect, perfect continuous.
// Set 9 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Past simple = eventos principais · past continuous = cenário / ação em andamento · past perfect = algo anterior · past perfect continuous = duração antes.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It ",
          after: " when we left the house.",
          options: ["was raining", "rained", "had rained"],
          correctAnswer: "was raining",
          hint: HINT,
          explanation: "Isso aí! Cenário em andamento → was raining.",
          correction: "Quase! Cenário em andamento → **was raining**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I couldn't open the door because I ",
          after: " my key.",
          options: ["was losing", "lost", "had lost"],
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
          before: "She ",
          after: " (call) me at 10 p.m.",
          answer: "called",
          hint: HINT,
          explanation: "Isso! Evento principal → called.",
          correction: "A resposta é **called**. Evento principal → called.",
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
            ["past simple", "evento principal"],
            ["past continuous", "cenário em andamento"],
            ["past perfect", "algo anterior"],
            ["past perfect continuous", "duração antes"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Os quatro tempos da narrativa.",
          correction: "Esse par não combina. past simple = evento principal · past continuous = cenário em andamento · past perfect = algo anterior · past perfect continuous = duração antes.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We had been walking for hours when we saw the lake.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm173S5.mp3"),
          options: [
            "We were walking for hours when we saw the lake.",
            "We had been walking for hours when we saw the lake.",
            "We had been walking for hours when we saw the lights.",
          ],
          correctAnswer: "We had been walking for hours when we saw the lake.",
          hint: "Escute had been walking e o final: lake ou lights.",
          explanation: "Ótimo ouvido! “We had been walking for hours when we saw the lake.”",
          correction: "A frase é **We had been walking for hours when we saw the lake.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu estava dormindo quando o telefone tocou.",
          answer: ["I", "was", "sleeping", "when", "the", "phone", "rang"],
          bank: [
            "I",
            "was",
            "sleeping",
            "when",
            "the",
            "phone",
            "rang",
            "rings",
            "slept",
          ],
          hint: HINT,
          explanation: "Perfeito! “I was sleeping when the phone rang.” Cenário + evento.",
          correction: "O certo é **I was sleeping when the phone rang.** Cenário + evento.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He was out of breath because he ",
          after: ".",
          options: ["had been running", "ran", "was running"],
          correctAnswer: "had been running",
          hint: HINT,
          explanation: "Isso aí! Duração antes → had been running.",
          correction: "Quase! Duração antes → **had been running**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "While I was cooking, the lights ",
          after: " (go) out.",
          answer: "went",
          hint: HINT,
          explanation: "Isso! Evento que interrompe → went.",
          correction: "A resposta é **went**. Evento que interrompe → went.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The sun was shining and the birds were singing.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm173S9.mp3"),
          options: [
            "The sun was setting and the birds were singing.",
            "The sun was shining and the kids were singing.",
            "The sun was shining and the birds were singing.",
          ],
          correctAnswer: "The sun was shining and the birds were singing.",
          hint: "Escute shining ou setting, e birds ou kids.",
          explanation: "Ótimo ouvido! “The sun was shining and the birds were singing.”",
          correction: "A frase é **The sun was shining and the birds were singing.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When we arrived, the show ",
          after: ", so we missed the start.",
          options: ["already starts", "had already started", "was starting already"],
          correctAnswer: "had already started",
          hint: HINT,
          explanation: "Isso aí! Começou antes → had already started. Lição completa! 🎉",
          correction: "Quase! Começou antes → **had already started**.",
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

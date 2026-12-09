import createLessonScreen from "../../LessonScreen";

// Narrative tenses (B1-B2), aula 3 (The main events): past simple para a sequência.
// Set 9 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Os eventos principais, um depois do outro, ficam no past simple: He opened the door, saw her and smiled.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He opened the door and ",
          after: " a strange man.",
          options: ["was seeing", "saw", "had seen"],
          correctAnswer: "saw",
          hint: HINT,
          explanation: "Isso aí! Sequência → saw.",
          correction: "Quase! Sequência → **saw**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She got up, ",
          after: " dressed and left the house.",
          options: ["got", "was getting", "had got"],
          correctAnswer: "got",
          hint: HINT,
          explanation: "Isso aí! Um evento depois do outro → got.",
          correction: "Quase! Um evento depois do outro → **got**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We ",
          after: " (arrive) at the hotel at midnight.",
          answer: "arrived",
          hint: HINT,
          explanation: "Isso! Evento → arrived.",
          correction: "A resposta é **arrived**. Evento → arrived.",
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
            ["picked up", "pegou"],
            ["ran away", "fugiu"],
            ["shouted", "gritou"],
            ["fell", "caiu"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Verbos de ação para histórias.",
          correction: "Esse par não combina. picked up = pegou · ran away = fugiu · shouted = gritou · fell = caiu.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I picked up the phone and called the police.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm175S5.mp3"),
          options: [
            "I picked up the phone and called my mother.",
            "I was picking up the phone when the police called.",
            "I picked up the phone and called the police.",
          ],
          correctAnswer: "I picked up the phone and called the police.",
          hint: "Escute o final: the police ou my mother.",
          explanation: "Ótimo ouvido! “I picked up the phone and called the police.”",
          correction: "A frase é **I picked up the phone and called the police.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele pegou a bolsa e saiu correndo.",
          answer: ["He", "took", "the", "bag", "and", "ran", "away"],
          bank: ["He", "took", "the", "bag", "and", "ran", "away", "was", "runs"],
          hint: HINT,
          explanation: "Perfeito! “He took the bag and ran away.” Sequência → past simple.",
          correction: "O certo é **He took the bag and ran away.** Sequência → past simple.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The thief ",
          after: " through the window and disappeared.",
          options: ["was jumping", "jumped", "had been jumping"],
          correctAnswer: "jumped",
          hint: HINT,
          explanation: "Isso aí! Evento → jumped.",
          correction: "Quase! Evento → **jumped**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Then she ",
          after: " (turn) around and smiled.",
          answer: "turned",
          hint: HINT,
          explanation: "Isso! Evento → turned.",
          correction: "A resposta é **turned**. Evento → turned.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The car stopped and two men got out.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm175S9.mp3"),
          options: [
            "The car stopped and two men got out.",
            "The car stopped and two men got in.",
            "The bus stopped and two men got out.",
          ],
          correctAnswer: "The car stopped and two men got out.",
          hint: "Escute car / bus e got out / got in.",
          explanation: "Ótimo ouvido! “The car stopped and two men got out.”",
          correction: "A frase é **The car stopped and two men got out.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When the alarm rang, everyone ",
          after: " the building.",
          options: ["was leaving", "had left", "left"],
          correctAnswer: "left",
          hint: HINT,
          explanation: "Isso aí! Reação ao alarme → left. Lição completa! 🎉",
          correction: "Quase! Reação ao alarme → **left**.",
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

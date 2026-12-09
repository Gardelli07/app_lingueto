import createLessonScreen from "../../LessonScreen";

// Present perfect continuous (B1-B2), aula 2 (How long…?): How long have you been…?
// Set 7 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Para perguntar a duração**: How long have / has + sujeito + been + -ing? · How long have you been studying?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How long ",
          after: " you been learning English?",
          options: ["did", "have", "are"],
          correctAnswer: "have",
          hint: HINT,
          explanation: "Isso aí! How long have you been…?",
          correction: "Quase! A pergunta é: How long **have** you been…?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How long has she been ",
          after: " here?",
          options: ["live", "lived", "living"],
          correctAnswer: "living",
          hint: HINT,
          explanation: "Mandou bem! has she been living.",
          correction: "Quase! been + -ing: **living**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "How long have they been ",
          after: " (wait)?",
          answer: "waiting",
          hint: HINT,
          explanation: "Isso! been + waiting.",
          correction: "A resposta é **waiting**.",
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
            [
              "How long have you been waiting?",
              "Há quanto tempo você está esperando?",
            ],
            ["For two hours.", "Há duas horas."],
            ["Since this morning.", "Desde hoje de manhã."],
            ["Not long.", "Não faz muito tempo."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Perfeito! Pergunta e respostas.",
          correction: "Esse par não combina. Respostas comuns: For two hours / Since this morning / Not long.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "How long have you been working here?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm160S5.mp3"),
          options: [
            "How long have you been working here?",
            "How long have you been working there?",
            "How long have you been walking here?",
          ],
          correctAnswer: "How long have you been working here?",
          hint: "Escute here ou there, e working ou walking.",
          explanation: "Ótimo ouvido! “How long have you been working here?”",
          correction: "A frase é **How long have you been working here?** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Há quanto tempo está chovendo?",
          answer: ["How", "long", "has", "it", "been", "raining"],
          bank: ["How", "long", "has", "it", "been", "raining", "have", "rained"],
          hint: HINT,
          explanation: "Muito bem! “How long has it been raining?”",
          correction: "O certo é **How long has it been raining?** It → has.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How long has he ",
          after: " playing the guitar?",
          options: ["being", "be", "been"],
          correctAnswer: "been",
          hint: HINT,
          explanation: "Isso aí! has he been playing.",
          correction: "Quase! has + **been** + -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "How long have you been ",
          after: " (drive)? – Since I was 18.",
          answer: "driving",
          hint: HINT,
          explanation: "Isso! been + driving.",
          correction: "A resposta é **driving**: drive → driving (tira o e).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I've been waiting for ages!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm160S9.mp3"),
          options: [
            "I've been waiting for ages!",
            "I've been waiting for hours!",
            "I was waiting for ages!",
          ],
          correctAnswer: "I've been waiting for ages!",
          hint: "Escute o final: ages ou hours. for ages = há séculos.",
          explanation: "Perfeito! for ages = há muito tempo.",
          correction: "A frase é **I've been waiting for ages!** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How long ",
          after: " your sister been working at the hospital?",
          options: ["have", "has", "is"],
          correctAnswer: "has",
          hint: HINT,
          explanation: "Mandou bem! your sister = she → has. Lição completa! 🎉",
          correction: "Quase lá! your sister = she → **has**.",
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

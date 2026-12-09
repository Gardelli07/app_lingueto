import createLessonScreen from "../../LessonScreen";

// Passive in other tenses & have something done (B1-B2), aula 5 (Get something done): versão informal.
// Set 21 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "get + objeto + particípio = igual a have something done, mais informal: We need to get the car fixed. I got my nails done.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "We need to ",
          after: " the car fixed.",
          options: ["got", "get", "getting"],
          correctAnswer: "get",
          hint: HINT,
          explanation: "Isso aí! need to + get.",
          correction: "Quase! need to + **get**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I got my nails ",
          after: " for the wedding.",
          options: ["done", "do", "doing"],
          correctAnswer: "done",
          hint: HINT,
          explanation: "Isso aí! get + objeto + done.",
          correction: "Quase! get + objeto + **done**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You should get that tooth ",
          after: " (check).",
          answer: "checked",
          hint: HINT,
          explanation: "Isso! get + tooth + checked.",
          correction: "A resposta é **checked**. get + tooth + checked.",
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
            ["get it fixed", "mandar consertar"],
            ["get it cleaned", "mandar limpar"],
            ["get it checked", "mandar verificar"],
            ["get it delivered", "mandar entregar"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Get something done.",
          correction: "Esse par não combina. get it fixed = mandar consertar · get it cleaned = mandar limpar · get it checked = mandar verificar · get it delivered = mandar entregar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I need to get my phone screen replaced.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm257S5.mp3"),
          options: [
            "I need to get my phone screen repaired.",
            "I need to replace my phone screen.",
            "I need to get my phone screen replaced.",
          ],
          correctAnswer: "I need to get my phone screen replaced.",
          hint: "Escute replaced / repaired e quem faz.",
          explanation: "Ótimo ouvido! “I need to get my phone screen replaced.”",
          correction: "A frase é **I need to get my phone screen replaced.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu vou mandar lavar meu carro.",
          answer: ["I'm", "going", "to", "get", "my", "car", "washed"],
          bank: ["I'm", "going", "to", "get", "my", "car", "washed", "wash", "got"],
          hint: HINT,
          explanation: "Perfeito! “I'm going to get my car washed.” get + objeto + particípio.",
          correction: "O certo é **I'm going to get my car washed.** get + objeto + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Where did you ",
          after: " your hair cut? It looks great!",
          options: ["get", "got", "getting"],
          correctAnswer: "get",
          hint: HINT,
          explanation: "Isso aí! did + get.",
          correction: "Quase! did + **get**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We are getting the windows ",
          after: " (clean) today.",
          answer: "cleaned",
          hint: HINT,
          explanation: "Isso! getting + windows + cleaned.",
          correction: "A resposta é **cleaned**. getting + windows + cleaned.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Did you get your passport renewed?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm257S9.mp3"),
          options: [
            "Did you get your passport stamped?",
            "Did you get your passport renewed?",
            "Did you renew your passport?",
          ],
          correctAnswer: "Did you get your passport renewed?",
          hint: "Escute renewed / stamped e a estrutura.",
          explanation: "Ótimo ouvido! “Did you get your passport renewed?”",
          correction: "A frase é **Did you get your passport renewed?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You can ",
          after: " your groceries delivered to your hotel.",
          options: ["get", "getting", "got"],
          correctAnswer: "get",
          hint: HINT,
          explanation: "Isso aí! can + get. Lição completa! 🎉",
          correction: "Quase! can + **get**.",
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

import createLessonScreen from "../../LessonScreen";

// Ability & permission (B1-B2), aula 6 (Be allowed to): regras e permissões.
// Set 12 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**be allowed to = ter permissão (regras)**: You're not allowed to smoke here. Passado: was / were allowed to.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You're not ",
          after: " to smoke here.",
          options: ["allow", "allowing", "allowed"],
          correctAnswer: "allowed",
          hint: HINT,
          explanation: "Isso aí! be allowed to.",
          correction: "Quase! be **allowed** to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "When I was a kid, I ",
          after: " allowed to watch TV at night.",
          options: ["didn't", "wasn't", "couldn't"],
          correctAnswer: "wasn't",
          hint: HINT,
          explanation: "Isso aí! Passado → wasn't allowed.",
          correction: "Quase! Passado → **wasn't** allowed.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Are we allowed ",
          after: " (to) take photos in the museum?",
          answer: "to",
          hint: HINT,
          explanation: "Isso! allowed to + verbo.",
          correction: "A resposta é **to**. allowed to + verbo.",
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
            ["You're allowed to…", "Você pode / tem permissão…"],
            ["You're not allowed to…", "É proibido…"],
            ["Were you allowed to…?", "Você podia…?"],
            ["Pets are not allowed.", "Proibido animais."],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Regras com allowed.",
          correction: "Esse par não combina. You're allowed to… = Você pode / tem permissão… · You're not allowed to… = É proibido… · Were you allowed to…? = Você podia…? · Pets are not allowed. = Proibido animais..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Dogs are not allowed on the beach.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm197S5.mp3"),
          options: [
            "Dogs are not allowed on the beach.",
            "Dogs are allowed on the beach.",
            "Dogs are not allowed in the park.",
          ],
          correctAnswer: "Dogs are not allowed on the beach.",
          hint: "Escute not allowed / allowed e beach / park.",
          explanation: "Ótimo ouvido! “Dogs are not allowed on the beach.”",
          correction: "A frase é **Dogs are not allowed on the beach.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Os funcionários não podem usar o celular.",
          answer: ["Employees", "aren't", "allowed", "to", "use", "their", "phones"],
          bank: [
            "Employees",
            "aren't",
            "allowed",
            "to",
            "use",
            "their",
            "phones",
            "allow",
            "can",
          ],
          hint: HINT,
          explanation: "Perfeito! “Employees aren't allowed to use their phones.” Regra → aren't allowed to.",
          correction: "O certo é **Employees aren't allowed to use their phones.** Regra → aren't allowed to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Students ",
          after: " allowed to use a dictionary in the exam.",
          options: ["do", "are", "can"],
          correctAnswer: "are",
          hint: HINT,
          explanation: "Isso aí! Students are allowed to.",
          correction: "Quase! Students **are** allowed to.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Were you ",
          after: " (allow) to stay out late as a teenager?",
          answer: "allowed",
          hint: HINT,
          explanation: "Isso! Were you allowed to…?",
          correction: "A resposta é **allowed**. Were you allowed to…?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Am I allowed to bring food inside?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm197S9.mp3"),
          options: [
            "Am I allowed to bring drinks inside?",
            "Are we allowed to bring food inside?",
            "Am I allowed to bring food inside?",
          ],
          correctAnswer: "Am I allowed to bring food inside?",
          hint: "Escute Am I / Are we e food / drinks.",
          explanation: "Ótimo ouvido! “Am I allowed to bring food inside?”",
          correction: "A frase é **Am I allowed to bring food inside?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "In this office, we ",
          after: " allowed to work from home on Fridays.",
          options: ["are", "can", "do"],
          correctAnswer: "are",
          hint: HINT,
          explanation: "Isso aí! we are allowed to. Lição completa! 🎉",
          correction: "Quase! we **are** allowed to.",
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

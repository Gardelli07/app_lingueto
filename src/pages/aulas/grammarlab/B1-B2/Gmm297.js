import createLessonScreen from "../../LessonScreen";

// Verb patterns (B1-B2), aula 6 (Be allowed to vs let): voz passiva × ativa.
// Set 27 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**let é ativo**: They didn't let me go. be allowed to é passivo: I wasn't allowed to go. Não existe ~~I wasn't let~~.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I wasn't ",
          after: " to go to the party.",
          options: ["allowed", "let", "allow"],
          correctAnswer: "allowed",
          hint: HINT,
          explanation: "Isso aí! Passivo → allowed to.",
          correction: "Quase! Passivo → **allowed** to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "They didn't ",
          after: " me go.",
          options: ["allow", "allowed", "let"],
          correctAnswer: "let",
          hint: HINT,
          explanation: "Isso aí! Ativo sem to → let me go.",
          correction: "Quase! Ativo sem to → **let** me go.",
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
          after: " swim here? (preposição)",
          answer: "to",
          hint: HINT,
          explanation: "Isso! allowed to.",
          correction: "A resposta é **to**. allowed to.",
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
            ["They let me go.", "= I was allowed to go."],
            ["They didn't let us enter.", "= We weren't allowed to enter."],
            ["She lets him drive.", "= He is allowed to drive."],
            ["They let the kids play.", "= The kids were allowed to play."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a sentence, then its meaning.",
          hint: HINT,
          explanation: "Mandou bem! Let × be allowed to.",
          correction: "Esse par não combina. They let me go. = = I was allowed to go. · They didn't let us enter. = = We weren't allowed to enter. · She lets him drive. = = He is allowed to drive. · They let the kids play. = = The kids were allowed to play..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You're not allowed to bring drinks into the park.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm297S5.mp3"),
          options: [
            "You're not allowed to bring drinks into the park.",
            "You're not allowed to bring food into the park.",
            "You're allowed to bring drinks into the park.",
          ],
          correctAnswer: "You're not allowed to bring drinks into the park.",
          hint: "Escute drinks / food e not allowed / allowed.",
          explanation: "Ótimo ouvido! “You're not allowed to bring drinks into the park.”",
          correction: "A frase é **You're not allowed to bring drinks into the park.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós não tínhamos permissão para tirar fotos.",
          answer: ["We", "weren't", "allowed", "to", "take", "photos"],
          bank: [
            "We",
            "weren't",
            "allowed",
            "to",
            "take",
            "photos",
            "let",
            "taking",
          ],
          hint: HINT,
          explanation: "Perfeito! “We weren't allowed to take photos.” weren't allowed to.",
          correction: "O certo é **We weren't allowed to take photos.** weren't allowed to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Pets ",
          after: " allowed in the hotel rooms.",
          options: ["isn't", "aren't", "doesn't"],
          correctAnswer: "aren't",
          hint: HINT,
          explanation: "Isso aí! Plural → aren't allowed.",
          correction: "Quase! Plural → **aren't** allowed.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "My parents didn't ",
          after: " me stay out late.",
          answer: "let",
          hint: HINT,
          explanation: "Isso! didn't let me.",
          correction: "A resposta é **let**. didn't let me.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "When I was a kid, I wasn't allowed to watch TV at night.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm297S9.mp3"),
          options: [
            "When I was a kid, my parents didn't let me watch TV.",
            "When I was a kid, I was allowed to watch TV at night.",
            "When I was a kid, I wasn't allowed to watch TV at night.",
          ],
          correctAnswer: "When I was a kid, I wasn't allowed to watch TV at night.",
          hint: "Escute a estrutura com atenção.",
          explanation: "Ótimo ouvido! “When I was a kid, I wasn't allowed to watch TV at night.”",
          correction: "A frase é **When I was a kid, I wasn't allowed to watch TV at night.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Will they ",
          after: " us use the pool after 10?",
          options: ["allow", "let", "allowed"],
          correctAnswer: "let",
          hint: HINT,
          explanation: "Isso aí! let + us + verbo → let. Lição completa! 🎉",
          correction: "Quase! **let** + us + verbo → let.",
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

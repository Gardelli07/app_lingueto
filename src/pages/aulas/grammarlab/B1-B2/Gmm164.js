import createLessonScreen from "../../LessonScreen";

// Present perfect continuous (B1-B2), aula 6 (State verbs): know, like, want, have (posse) sem continuous.
// Set 7 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Verbos de estado (know, like, love, want, believe, belong, have = possuir) não usam continuous: I've known her for years (não *I've been knowing*).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I've ",
          after: " her for ten years.",
          options: ["been knowing", "known", "knew"],
          correctAnswer: "known",
          hint: HINT,
          explanation: "Isso aí! know é verbo de estado → known.",
          correction: "Quase! Know não usa continuous: I've **known**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She's ",
          after: " that car since 2015.",
          options: ["had", "been having", "having"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Mandou bem! have = possuir → had.",
          correction: "Quase! have (possuir) → has **had**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I've always ",
          after: " (want) to visit Japan.",
          answer: "wanted",
          hint: HINT,
          explanation: "Isso! want = estado → wanted.",
          correction: "A resposta é **wanted**.",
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
            ["know", "conhecer / saber"],
            ["belong", "pertencer"],
            ["believe", "acreditar"],
            ["own", "possuir"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Perfeito! Verbos de estado.",
          correction: "Esse par não combina. know = conhecer · belong = pertencer · believe = acreditar · own = possuir.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "We've known each other since school.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm164S5.mp3"),
          options: [
            "We've known each other for years.",
            "We knew each other at school.",
            "We've known each other since school.",
          ],
          correctAnswer: "We've known each other since school.",
          hint: "Escute since school ou for years, e We've known ou We knew.",
          explanation: "Ótimo ouvido! “We've known each other since school.”",
          correction: "A frase é **We've known each other since school.** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Esse livro é meu há anos.",
          answer: ["This", "book", "has", "belonged", "to", "me", "for", "years"],
          bank: [
            "This",
            "book",
            "has",
            "belonged",
            "to",
            "me",
            "for",
            "years",
            "been",
            "belonging",
          ],
          hint: HINT,
          explanation: "Muito bem! belong = estado → has belonged.",
          correction: "O certo é **This book has belonged to me for years.**",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He's ",
          after: " a lot of exercise recently. He looks great!",
          options: ["known", "been doing", "belonged"],
          correctAnswer: "been doing",
          hint: "**do é verbo de ação → pode usar continuous**: he's been doing exercise.",
          explanation: "Isso aí! do = ação → been doing.",
          correction: "Quase! do é ação → **been doing**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I've ",
          after: " (like) jazz since I was a teenager.",
          answer: "liked",
          hint: HINT,
          explanation: "Isso! like = estado → liked.",
          correction: "A resposta é **liked**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I've had this phone for three years.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm164S9.mp3"),
          options: [
            "I've had this phone for three years.",
            "I've had this phone for two years.",
            "I've been using this phone for three years.",
          ],
          correctAnswer: "I've had this phone for three years.",
          hint: "Escute had ou been using, e o número de anos.",
          explanation: "Perfeito! have = possuir → had.",
          correction: "A frase é **I've had this phone for three years.** Use o botão 0.5×.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "How long have you ",
          after: " about this problem?",
          options: ["been knowing", "know", "known"],
          correctAnswer: "known",
          hint: HINT,
          explanation: "Mandou bem! know → known. Lição completa! 🎉",
          correction: "Quase lá! Know não usa continuous: have you **known**.",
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

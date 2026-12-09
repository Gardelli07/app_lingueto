import createLessonScreen from "../../LessonScreen";

// Question tags & indirect questions (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 33 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Frase negativa → tag positiva**: You don't like coffee, do you? It isn't far, is it? He can't swim, can he?";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's beautiful here, ",
          after: "?",
          options: ["is it", "doesn't it", "isn't it"],
          correctAnswer: "isn't it",
          hint: "Question tag = 'né?'. Frase afirmativa → tag negativa com o mesmo auxiliar: It's cold, isn't it? You like it, don't you? She went, didn't she?",
          explanation: "Isso aí! → isn't it?",
          correction: "Quase! → **isn't it**?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You haven't seen my keys, ",
          after: "?",
          options: ["have you", "haven't you", "did you"],
          correctAnswer: "have you",
          hint: HINT,
          explanation: "Isso aí! → have you?",
          correction: "Quase! → **have you**?",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Let's go, ",
          after: "?",
          options: ["will we", "shall we", "do we"],
          correctAnswer: "shall we",
          hint: "**Especiais**: I'm → aren't I? · Let's → shall we? · Imperativo → will you? (Close the door, will you?) · There is → isn't there?",
          explanation: "Isso aí! → shall we?",
          correction: "Quase! → **shall we**?",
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
            ["isn't it?", "afirmativa → negativa"],
            ["do you?", "negativa → positiva"],
            ["Do you know if…?", "indireta sim/não"],
            ["Who called?", "pergunta de sujeito"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap an example, then its rule.",
          hint: "**Tags**: afirmativa → negativa, negativa → positiva · Indiretas: ordem afirmativa · Sujeito: sem did · Objeto: com did.",
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. isn't it? = afirmativa → negativa · do you? = negativa → positiva · Do you know if…? = indireta sim/não · Who called? = pergunta de sujeito.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Could you tell me when the next train leaves?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm340S5.mp3"),
          options: [
            "Could you tell me when does the next train leave?",
            "Could you tell me when the next bus leaves?",
            "Could you tell me when the next train leaves?",
          ],
          correctAnswer: "Could you tell me when the next train leaves?",
          hint: "Escute a ordem e train / bus.",
          explanation: "Ótimo ouvido! “Could you tell me when the next train leaves?”",
          correction: "A frase é **Could you tell me when the next train leaves?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Do you know where the hotel ",
          after: "? (verbo be)",
          answer: "is",
          hint: "**Pergunta indireta (mais educada)**: Could you tell me / Do you know + wh- + sujeito + verbo (ordem de afirmação, sem do/does/did): Where is the station? → Could you tell me where the station is?",
          explanation: "Isso! the hotel is.",
          correction: "A resposta é **is**. the hotel is.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Você sabe se o museu está aberto?",
          answer: ["Do", "you", "know", "if", "the", "museum", "is", "open"],
          bank: [
            "Do",
            "you",
            "know",
            "if",
            "the",
            "museum",
            "is",
            "open",
            "does",
            "what",
          ],
          hint: "**Pergunta indireta de sim/não**: Do you know / Can you tell me + if / whether + ordem afirmativa: Is the shop open? → Do you know if the shop is open?",
          explanation: "Perfeito! “Do you know if the museum is open?” if + ordem afirmativa.",
          correction: "O certo é **Do you know if the museum is open?** if + ordem afirmativa.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Who ",
          after: " this delicious cake?",
          options: ["did make", "made", "did made"],
          correctAnswer: "made",
          hint: "**Pergunta de sujeito (quem fez?)**: sem do/did: Who called you? What happened? Pergunta de objeto (quem recebeu?): com do/did: Who did you call?",
          explanation: "Isso aí! Sujeito → made.",
          correction: "Quase! Sujeito → **made**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You're coming to the party, aren't you?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm340S9.mp3"),
          options: [
            "You're coming to the party, aren't you?",
            "You're coming to the party, are you?",
            "You're coming to the beach, aren't you?",
          ],
          correctAnswer: "You're coming to the party, aren't you?",
          hint: "Escute aren't / are e party / beach.",
          explanation: "Ótimo ouvido! “You're coming to the party, aren't you?”",
          correction: "A frase é **You're coming to the party, aren't you?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "He doesn't speak Spanish, ",
          after: " he?",
          answer: "does",
          hint: HINT,
          explanation: "Isso! → does he? Set 33 completo! 🎉",
          correction: "A resposta é **does**. → does he?",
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

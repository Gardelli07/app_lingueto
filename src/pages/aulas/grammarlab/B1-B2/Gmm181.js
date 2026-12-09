import createLessonScreen from "../../LessonScreen";

// Future forms (B1-B2), aula 3 (Present continuous for arrangements): compromissos combinados.
// Set 10 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "Present continuous para compromissos combinados com outra pessoa, com hora / data: I'm meeting Anna at 7.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " Anna for lunch tomorrow.",
          options: ["'m meeting", "meet", "met"],
          correctAnswer: "'m meeting",
          hint: HINT,
          explanation: "Isso aí! Compromisso combinado → I'm meeting.",
          correction: "Quase! Compromisso combinado → I'm meeting.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "What ",
          after: " you doing on Saturday night?",
          options: ["will", "are", "do"],
          correctAnswer: "are",
          hint: HINT,
          explanation: "Isso aí! What are you doing…? (planos).",
          correction: "Quase! What **are** you doing…? (planos).",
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
          after: " (fly) to Lisbon on Friday. We have the tickets.",
          answer: "are flying",
          hint: HINT,
          explanation: "Isso! Combinado, com passagem → are flying.",
          correction: "A resposta é **are flying**. Combinado, com passagem → are flying.",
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
            ["I'm seeing the doctor at 3.", "Tenho médico às 3."],
            ["She's coming for dinner.", "Ela vem jantar."],
            ["We're leaving tomorrow.", "Vamos embora amanhã."],
            [
              "Are you doing anything tonight?",
              "Vai fazer algo hoje à noite?",
            ],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Compromissos.",
          correction: "Esse par não combina. I'm seeing the doctor at 3. = Tenho médico às 3. · She's coming for dinner. = Ela vem jantar. · We're leaving tomorrow. = Vamos embora amanhã. · Are you doing anything tonight? = Vai fazer algo hoje à noite?.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'm having dinner with my parents tonight.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm181S5.mp3"),
          options: [
            "I'm having lunch with my parents tonight.",
            "I'm having dinner with my friends tonight.",
            "I'm having dinner with my parents tonight.",
          ],
          correctAnswer: "I'm having dinner with my parents tonight.",
          hint: "Escute dinner / lunch e parents / friends.",
          explanation: "Ótimo ouvido! “I'm having dinner with my parents tonight.”",
          correction: "A frase é **I'm having dinner with my parents tonight.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ele vai jogar tênis com o Tom amanhã.",
          answer: ["He's", "playing", "tennis", "with", "Tom", "tomorrow"],
          bank: [
            "He's",
            "playing",
            "tennis",
            "with",
            "Tom",
            "tomorrow",
            "plays",
            "will",
          ],
          hint: HINT,
          explanation: "Perfeito! “He's playing tennis with Tom tomorrow.” Compromisso → present continuous.",
          correction: "O certo é **He's playing tennis with Tom tomorrow.** Compromisso → present continuous.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Sorry, I can't come. I ",
          after: " my grandmother on Sunday.",
          options: ["visit", "visited", "'m visiting"],
          correctAnswer: "'m visiting",
          hint: HINT,
          explanation: "Isso aí! Compromisso → I'm visiting.",
          correction: "Quase! Compromisso → I'm visiting.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "They're ",
          after: " (get) married in May.",
          answer: "getting",
          hint: HINT,
          explanation: "Isso! are + getting.",
          correction: "A resposta é **getting**. are + getting.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Are you coming to the party on Friday?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm181S9.mp3"),
          options: [
            "Are you coming to the party on Friday?",
            "Are you going to the party on Friday?",
            "Are you coming to the party on Sunday?",
          ],
          correctAnswer: "Are you coming to the party on Friday?",
          hint: "Escute coming / going e Friday / Sunday.",
          explanation: "Ótimo ouvido! “Are you coming to the party on Friday?”",
          correction: "A frase é **Are you coming to the party on Friday?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The CEO ",
          after: " the new office next Monday.",
          options: ["opened", "is opening", "opens up yesterday"],
          correctAnswer: "is opening",
          hint: HINT,
          explanation: "Isso aí! Evento combinado → is opening. Lição completa! 🎉",
          correction: "Quase! Evento combinado → **is opening**.",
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

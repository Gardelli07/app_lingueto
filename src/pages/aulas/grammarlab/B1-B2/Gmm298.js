import createLessonScreen from "../../LessonScreen";

// Verb patterns (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 27 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "want / would like + pessoa + to + verbo = querer que alguém faça: I want you to stay. (não ~~I want that you stay~~)";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'd like you ",
          after: " my family.",
          options: ["to meet", "meet", "meeting"],
          correctAnswer: "to meet",
          hint: HINT,
          explanation: "Isso aí! would like + you + to.",
          correction: "Quase! would like + you + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The heat made me ",
          after: " really thirsty.",
          options: ["to feel", "feeling", "feel"],
          correctAnswer: "feel",
          hint: "**make + pessoa + verbo (sem to) = obrigar / fazer alguém**: My boss made me work late. That film made me cry.",
          explanation: "Isso aí! make + me + feel.",
          correction: "Quase! make + me + **feel**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "My parents let me ",
          after: " the car last weekend.",
          options: ["to use", "using", "use"],
          correctAnswer: "use",
          hint: "**let + pessoa + verbo (sem to) = deixar, permitir**: My parents let me go. Let me help you.",
          explanation: "Isso aí! let + me + use.",
          correction: "Quase! let + me + **use**.",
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
            ["want someone", "to do (querer que)"],
            ["make someone", "do (obrigar)"],
            ["let someone", "do (deixar)"],
            ["be allowed", "to do (ter permissão)"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a verb, then its pattern.",
          hint: "want/ask/tell/advise + pessoa + to · make/let + pessoa + verbo sem to · help + pessoa + (to) · be allowed to.",
          explanation: "Mandou bem! Padrões verbais.",
          correction: "Esse par não combina. want someone = to do (querer que) · make someone = do (obrigar) · let someone = do (deixar) · be allowed = to do (ter permissão).",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "The receptionist asked us to wait in the lobby.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm298S5.mp3"),
          options: [
            "The receptionist asked us to wait in the lobby.",
            "The receptionist told us to wait in the lobby.",
            "The receptionist asked us to wait in the car.",
          ],
          correctAnswer: "The receptionist asked us to wait in the lobby.",
          hint: "Escute asked / told e lobby / car.",
          explanation: "Ótimo ouvido! “The receptionist asked us to wait in the lobby.”",
          correction: "A frase é **The receptionist asked us to wait in the lobby.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Could you help me ",
          after: " (fix) my bike?",
          answer: "fix",
          instruction: "Type the verb without to.",
          hint: "help + pessoa + verbo ou help + pessoa + to + verbo (os dois estão certos): Can you help me carry this? / help me to carry.",
          explanation: "Isso! help + me + fix.",
          correction: "A resposta é **fix**. help + me + fix.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O médico me aconselhou a descansar.",
          answer: ["The", "doctor", "advised", "me", "to", "rest"],
          bank: ["The", "doctor", "advised", "me", "to", "rest", "resting", "I"],
          hint: "ask / tell / advise / remind / invite / encourage + pessoa + to + verbo: She asked me to help. The doctor advised him to rest.",
          explanation: "Perfeito! “The doctor advised me to rest.” advise + me + to.",
          correction: "O certo é **The doctor advised me to rest.** advise + me + to.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You aren't ",
          after: " to park here.",
          options: ["let", "allowed", "allow"],
          correctAnswer: "allowed",
          hint: "**let é ativo**: They didn't let me go. be allowed to é passivo: I wasn't allowed to go. Não existe ~~I wasn't let~~.",
          explanation: "Isso aí! → allowed to.",
          correction: "Quase! → **allowed** to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Let me know when you get to the hotel.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm298S9.mp3"),
          options: [
            "Let me know when you get to the airport.",
            "Let me know when you get to the hotel.",
            "Tell me when you get to the hotel.",
          ],
          correctAnswer: "Let me know when you get to the hotel.",
          hint: "Escute hotel / airport e Let me know / Tell me.",
          explanation: "Ótimo ouvido! “Let me know when you get to the hotel.”",
          correction: "A frase é **Let me know when you get to the hotel.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "My mom wants me ",
          after: " (call) her every day.",
          answer: "to call",
          instruction: "Type to + the verb.",
          hint: HINT,
          explanation: "Isso! to call. Set 27 completo! 🎉",
          correction: "A resposta é **to call**. to call.",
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

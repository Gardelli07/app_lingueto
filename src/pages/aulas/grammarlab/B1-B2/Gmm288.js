import createLessonScreen from "../../LessonScreen";

// Gerunds & infinitives (B1-B2), aula 4 (-ing as subject): atividade como sujeito.
// Set 26 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Uma atividade como sujeito da frase vai com -ing**: Swimming is good for you. Learning English takes time.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " is good for you.",
          options: ["Swim", "Swimming", "To swimming"],
          correctAnswer: "Swimming",
          hint: HINT,
          explanation: "Isso aí! Sujeito → Swimming.",
          correction: "Quase! Sujeito → **Swimming**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " English takes time.",
          options: ["Learning", "Learn", "Learns"],
          correctAnswer: "Learning",
          hint: HINT,
          explanation: "Isso aí! Sujeito → Learning.",
          correction: "Quase! Sujeito → **Learning**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "",
          after: " (eat) too much sugar is bad for your teeth.",
          answer: "Eating",
          hint: HINT,
          explanation: "Isso! Sujeito → Eating.",
          correction: "A resposta é **Eating**. Sujeito → Eating.",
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
            ["Running", "is great exercise."],
            ["Smoking", "is bad for your health."],
            ["Travelling", "opens your mind."],
            ["Shopping in Orlando", "can be cheap."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the beginning, then its ending.",
          hint: HINT,
          explanation: "Mandou bem! -ing como sujeito.",
          correction: "Esse par não combina. Running = is great exercise. · Smoking = is bad for your health. · Travelling = opens your mind. · Shopping in Orlando = can be cheap..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Driving in Miami can be stressful.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm288S5.mp3"),
          options: [
            "Driving in Miami can be stressful.",
            "Driving in Miami can be fun.",
            "Living in Miami can be stressful.",
          ],
          correctAnswer: "Driving in Miami can be stressful.",
          hint: "Escute stressful / fun e Driving / Living.",
          explanation: "Ótimo ouvido! “Driving in Miami can be stressful.”",
          correction: "A frase é **Driving in Miami can be stressful.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ler antes de dormir me ajuda a relaxar.",
          answer: ["Reading", "before", "bed", "helps", "me", "relax"],
          bank: [
            "Reading",
            "before",
            "bed",
            "helps",
            "me",
            "relax",
            "Read",
            "help",
          ],
          hint: HINT,
          explanation: "Perfeito! “Reading before bed helps me relax.” Sujeito → -ing.",
          correction: "O certo é **Reading before bed helps me relax.** Sujeito → -ing.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " a new language is fun.",
          options: ["Learn", "Learning", "Learned"],
          correctAnswer: "Learning",
          hint: HINT,
          explanation: "Isso aí! → Learning.",
          correction: "Quase! → **Learning**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "",
          after: " (walk) on the beach at sunset is wonderful.",
          answer: "Walking",
          hint: HINT,
          explanation: "Isso! → Walking.",
          correction: "A resposta é **Walking**. → Walking.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Waking up early is hard for me.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm288S9.mp3"),
          options: [
            "Waking up late is hard for me.",
            "Wake up early is hard for me.",
            "Waking up early is hard for me.",
          ],
          correctAnswer: "Waking up early is hard for me.",
          hint: "Escute early / late e Waking / Wake.",
          explanation: "Ótimo ouvido! “Waking up early is hard for me.”",
          correction: "A frase é **Waking up early is hard for me.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "",
          after: " too much coffee keeps me awake.",
          options: ["Drink", "Drinks", "Drinking"],
          correctAnswer: "Drinking",
          hint: HINT,
          explanation: "Isso aí! → Drinking. Lição completa! 🎉",
          correction: "Quase! → **Drinking**.",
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

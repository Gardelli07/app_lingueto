import createLessonScreen from "../../LessonScreen";

// SET 20 (B1-B2), aula 1 (Present simple passive): am / is / are + particípio.
// Set 20 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Voz passiva no presente**: am / is / are + particípio. O foco é no que sofre a ação: English is spoken all over the world. Rice is grown in Asia.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "English ",
          after: " all over the world.",
          options: ["is spoken", "speaks", "is speak"],
          correctAnswer: "is spoken",
          hint: HINT,
          explanation: "Isso aí! Passiva → is spoken.",
          correction: "Quase! Passiva → **is spoken**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "These cars ",
          after: " in Japan.",
          options: ["is made", "make", "are made"],
          correctAnswer: "are made",
          hint: HINT,
          explanation: "Isso aí! Plural → are made.",
          correction: "Quase! Plural → **are made**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Coffee is ",
          after: " (grow) in Brazil.",
          answer: "grown",
          hint: HINT,
          explanation: "Isso! is + grown.",
          correction: "A resposta é **grown**. is + grown.",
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
            ["is spoken", "é falado"],
            ["are made", "são feitos"],
            ["is sold", "é vendido"],
            ["are used", "são usados"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Passiva no presente.",
          correction: "Esse par não combina. is spoken = é falado · are made = são feitos · is sold = é vendido · are used = são usados.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Orange juice is produced in Florida.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm246S5.mp3"),
          options: [
            "Orange juice was produced in Florida.",
            "Orange juice is produced in California.",
            "Orange juice is produced in Florida.",
          ],
          correctAnswer: "Orange juice is produced in Florida.",
          hint: "Escute is / was e Florida / California.",
          explanation: "Ótimo ouvido! “Orange juice is produced in Florida.”",
          correction: "A frase é **Orange juice is produced in Florida.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "O jantar é servido às sete.",
          answer: ["Dinner", "is", "served", "at", "seven"],
          bank: ["Dinner", "is", "served", "at", "seven", "serves", "are"],
          hint: HINT,
          explanation: "Perfeito! “Dinner is served at seven.” is + particípio.",
          correction: "O certo é **Dinner is served at seven.** is + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The office ",
          after: " every evening.",
          options: ["is cleaned", "cleans", "are cleaned"],
          correctAnswer: "is cleaned",
          hint: HINT,
          explanation: "Isso aí! Singular → is cleaned.",
          correction: "Quase! Singular → **is cleaned**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "These phones ",
          after: " (make) in China.",
          answer: "are made",
          instruction: "Type both words.",
          hint: HINT,
          explanation: "Isso! are made.",
          correction: "A resposta é **are made**. are made.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Credit cards are accepted here.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm246S9.mp3"),
          options: [
            "Credit cards aren't accepted here.",
            "Credit cards are accepted here.",
            "Credit cards are accepted there.",
          ],
          correctAnswer: "Credit cards are accepted here.",
          hint: "Escute are / aren't e here / there.",
          explanation: "Ótimo ouvido! “Credit cards are accepted here.”",
          correction: "A frase é **Credit cards are accepted here.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Spanish ",
          after: " in many parts of Miami.",
          options: ["is spoken", "speaks", "is speaking"],
          correctAnswer: "is spoken",
          hint: HINT,
          explanation: "Isso aí! Passiva → is spoken. Lição completa! 🎉",
          correction: "Quase! Passiva → **is spoken**.",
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

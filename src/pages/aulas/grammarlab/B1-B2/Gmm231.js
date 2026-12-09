import createLessonScreen from "../../LessonScreen";

// SET 17 (B1-B2), aula 6 (Could and might): would × could × might.
// Set 17 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Na parte do resultado**: would (faria) · could (poderia, seria capaz) · might (talvez fizesse). If I had a car, I could drive you.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I had a car, I ",
          after: " drive you to the airport.",
          options: ["could", "can", "will"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! Possibilidade imaginária → could.",
          correction: "Quase! Possibilidade imaginária → **could**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you asked him nicely, he ",
          after: " say yes. (talvez)",
          options: ["will", "may to", "might"],
          correctAnswer: "might",
          hint: HINT,
          explanation: "Isso aí! Talvez → might.",
          correction: "Quase! Talvez → **might**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If I spoke Spanish, I ",
          after: " (could) work in Mexico.",
          answer: "could",
          instruction: "Type the modal verb.",
          hint: HINT,
          explanation: "Isso! could.",
          correction: "A resposta é **could**. could.",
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
            ["would", "faria"],
            ["could", "poderia"],
            ["might", "talvez fizesse"],
            ["wouldn't", "não faria"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT,
          explanation: "Mandou bem! Would, could, might.",
          correction: "Esse par não combina. would = faria · could = poderia · might = talvez fizesse · wouldn't = não faria.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If we left now, we might catch the last train.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm231S5.mp3"),
          options: [
            "If we left now, we might catch the last train.",
            "If we left now, we would catch the last train.",
            "If we leave now, we'll catch the last train.",
          ],
          correctAnswer: "If we left now, we might catch the last train.",
          hint: "Escute might / would / 'll.",
          explanation: "Ótimo ouvido! “If we left now, we might catch the last train.”",
          correction: "A frase é **If we left now, we might catch the last train.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Se eu tivesse um barco, eu poderia pescar todo dia.",
          answer: [
            "If",
            "I",
            "had",
            "a",
            "boat,",
            "I",
            "could",
            "fish",
            "every",
            "day",
          ],
          bank: [
            "If",
            "I",
            "had",
            "a",
            "boat,",
            "I",
            "could",
            "fish",
            "every",
            "day",
            "can",
            "have",
          ],
          hint: HINT,
          explanation: "Perfeito! “If I had a boat, I could fish every day.” if + passado, could.",
          correction: "O certo é **If I had a boat, I could fish every day.** if + passado, could.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If you practised more, you ",
          after: " play much better.",
          options: ["can", "will can", "could"],
          correctAnswer: "could",
          hint: HINT,
          explanation: "Isso aí! Capacidade imaginária → could.",
          correction: "Quase! Capacidade imaginária → **could**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "If it was sunny, we ",
          after: " (might) go to the beach.",
          answer: "might",
          instruction: "Type the modal verb.",
          hint: HINT,
          explanation: "Isso! might.",
          correction: "A resposta é **might**. might.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "If I had more time, I could learn to play the guitar.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm231S9.mp3"),
          options: [
            "If I had more time, I could learn to play the piano.",
            "If I had more time, I could learn to play the guitar.",
            "If I have more time, I can learn to play the guitar.",
          ],
          correctAnswer: "If I had more time, I could learn to play the guitar.",
          hint: "Escute guitar / piano e could / can.",
          explanation: "Ótimo ouvido! “If I had more time, I could learn to play the guitar.”",
          correction: "A frase é **If I had more time, I could learn to play the guitar.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If she ",
          after: " here, she could help us.",
          options: ["is", "will be", "was"],
          correctAnswer: "was",
          hint: HINT,
          explanation: "Isso aí! Depois do if → was. Lição completa! 🎉",
          correction: "Quase! Depois do if → **was**.",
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

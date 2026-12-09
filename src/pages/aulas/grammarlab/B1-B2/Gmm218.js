import createLessonScreen from "../../LessonScreen";

// SET 15 (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 15 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**should have + particípio = deveria ter feito (e não fez)**: I should have studied more. shouldn't have + particípio = não deveria ter feito (e fez).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I missed the bus. I ",
          after: " left earlier.",
          options: ["must have", "should have", "can't have"],
          correctAnswer: "should have",
          hint: HINT,
          explanation: "Isso aí! Arrependimento → should have.",
          correction: "Quase! Arrependimento → **should have**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Her car isn't here. She ",
          after: " gone out.",
          options: ["should have", "can't have", "must have"],
          correctAnswer: "must have",
          hint: "must have + particípio = com certeza aconteceu (dedução sobre o passado): Her bag is gone. She must have left.",
          explanation: "Isso aí! Dedução certa → must have.",
          correction: "Quase! Dedução certa → **must have**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " broken the vase. He wasn't at home.",
          options: ["must have", "can't have", "might have"],
          correctAnswer: "can't have",
          hint: "can't have / couldn't have + particípio = com certeza não aconteceu: He can't have seen us. We were hiding.",
          explanation: "Isso aí! Impossível → can't have.",
          correction: "Quase! Impossível → **can't have**.",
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
            ["should have", "deveria ter"],
            ["could have", "poderia ter"],
            ["must have", "com certeza"],
            ["might have", "talvez tenha"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: "**Modal + have + particípio fala do passado**: should have (deveria ter) · could have (poderia ter) · must have (com certeza) · might have (talvez) · can't have (impossível) · would have (teria).",
          explanation: "Mandou bem! Modais no passado.",
          correction: "Esse par não combina. should have = deveria ter · could have = poderia ter · must have = com certeza · might have = talvez tenha.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You could have hurt yourself!",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm218S5.mp3"),
          options: [
            "You should have hurt yourself!",
            "You could have helped yourself!",
            "You could have hurt yourself!",
          ],
          correctAnswer: "You could have hurt yourself!",
          hint: "Escute could / should e hurt / helped.",
          explanation: "Ótimo ouvido! “You could have hurt yourself!”",
          correction: "A frase é **You could have hurt yourself!** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'm not sure. They might have ",
          after: " (forget) about the meeting.",
          answer: "forgotten",
          hint: "**might have / may have + particípio = talvez tenha acontecido**: They might have missed the bus.",
          explanation: "Isso! might have + forgotten.",
          correction: "A resposta é **forgotten**. might have + forgotten.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu teria te contado.",
          answer: ["I", "would", "have", "told", "you"],
          bank: ["I", "would", "have", "told", "you", "will", "tell"],
          hint: "would have + particípio = teria feito (numa situação imaginada): I would have helped you, but you didn't ask.",
          explanation: "Perfeito! “I would have told you.” would have + particípio.",
          correction: "O certo é **I would have told you.** would have + particípio.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " told me! I would have helped.",
          options: ["could have", "must have", "can't have"],
          correctAnswer: "could have",
          hint: "could have + particípio = poderia ter feito (era possível, mas não aconteceu): You could have called me!",
          explanation: "Isso aí! Era possível → could have.",
          correction: "Quase! Era possível → **could have**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She must have been really tired.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm218S9.mp3"),
          options: [
            "She can't have been really tired.",
            "She must have been really tired.",
            "She must have been really angry.",
          ],
          correctAnswer: "She must have been really tired.",
          hint: "Escute must / can't e tired / angry.",
          explanation: "Ótimo ouvido! “She must have been really tired.”",
          correction: "A frase é **She must have been really tired.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You shouldn't have ",
          after: " (drive) so fast.",
          answer: "driven",
          hint: HINT,
          explanation: "Isso! shouldn't have + driven. Set 15 completo! 🎉",
          correction: "A resposta é **driven**. shouldn't have + driven.",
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

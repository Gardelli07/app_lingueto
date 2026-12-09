import createLessonScreen from "../../LessonScreen";

// Phrasal verbs (B1-B2), aula 7 (Review): mistura das aulas 1–6.
// Set 31 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Três partes**: verbo + 2 partículas, nunca se separam: look forward to (estar ansioso por) · run out of (ficar sem) · get along with (se dar bem com) · come up with (ter uma ideia).";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "Don't give ",
          after: ". Keep trying!",
          options: ["out", "off", "up"],
          correctAnswer: "up",
          hint: "Phrasal verb = verbo + partícula (up, off, on, out, after…) com sentido novo: give up = desistir · look after = cuidar · find out = descobrir.",
          explanation: "Isso aí! → give up.",
          correction: "Quase! → give **up**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's cold. Put your coat ",
          after: ".",
          options: ["off", "up", "on"],
          correctAnswer: "on",
          hint: "**Do dia a dia**: get up (levantar) · put on (vestir) · take off (tirar a roupa / decolar) · turn on / off (ligar / desligar) · pick up (buscar, pegar).",
          explanation: "Isso aí! → put on.",
          correction: "Quase! → put **on**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The music is too loud. Turn ",
          after: " down.",
          options: ["them", "it", "on"],
          correctAnswer: "it",
          hint: "**Separáveis**: o objeto pode ficar no meio ou no fim: Turn the TV off / Turn off the TV. Com pronome (it, them, her), SEMPRE no meio: Turn it off. (não ~~turn off it~~)",
          explanation: "Isso aí! Pronome no meio → turn it down.",
          correction: "Quase! Pronome no meio → turn **it** down.",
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
            ["give up", "desistir"],
            ["look for", "procurar"],
            ["run out of", "ficar sem"],
            ["set up", "organizar"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: "**Phrasal verbs**: sentido novo · separáveis (pronome no meio) · inseparáveis · de três partes.",
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. give up = desistir · look for = procurar · run out of = ficar sem · set up = organizar.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "I'm looking for a good Cuban restaurant.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm326S5.mp3"),
          options: [
            "I'm looking for a good Cuban restaurant.",
            "I'm looking at a good Cuban restaurant.",
            "I'm looking for a good Mexican restaurant.",
          ],
          correctAnswer: "I'm looking for a good Cuban restaurant.",
          hint: "Escute for / at e Cuban / Mexican.",
          explanation: "Ótimo ouvido! “I'm looking for a good Cuban restaurant.”",
          correction: "A frase é **I'm looking for a good Cuban restaurant.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "We have run out ",
          after: " sunscreen.",
          answer: "of",
          hint: HINT,
          explanation: "Isso! run out of.",
          correction: "A resposta é **of**. run out of.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu encontrei minha professora no shopping.",
          answer: ["I", "ran", "into", "my", "teacher", "at", "the", "mall"],
          bank: [
            "I",
            "ran",
            "into",
            "my",
            "teacher",
            "at",
            "the",
            "mall",
            "out",
            "in",
          ],
          hint: "**Inseparáveis**: o objeto sempre vem depois da partícula: look after the kids · run into a friend · get on the bus · look for my keys.",
          explanation: "Perfeito! “I ran into my teacher at the mall.” run into.",
          correction: "O certo é **I ran into my teacher at the mall.** run into.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I'm really looking forward ",
          after: " the trip.",
          options: ["for", "at", "to"],
          correctAnswer: "to",
          hint: HINT,
          explanation: "Isso aí! → looking forward to.",
          correction: "Quase! → looking forward **to**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Can you pick me up after work?",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm326S9.mp3"),
          options: [
            "Can you pick me up after school?",
            "Can you pick me up after work?",
            "Can you take me out after work?",
          ],
          correctAnswer: "Can you pick me up after work?",
          hint: "Escute work / school e pick up / take out.",
          explanation: "Ótimo ouvido! “Can you pick me up after work?”",
          correction: "A frase é **Can you pick me up after work?** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'll follow ",
          after: " with an email tomorrow.",
          answer: "up",
          hint: "**No trabalho**: set up (montar, organizar) · carry out (realizar) · follow up (dar seguimento) · deal with (lidar com) · put off (adiar) · fill in / out (preencher).",
          explanation: "Isso! → follow up. Set 31 completo! 🎉",
          correction: "A resposta é **up**. → follow up.",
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

import createLessonScreen from "../../LessonScreen";

// Obligation & advice (B1-B2), aula 7 (Review): Revisão do Set 13.
// Set 13 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "mustn't = é proibido, não faça! · don't have to = não é necessário, você escolhe.";
const HINT_2 =
  "**should / ought to + verbo = conselho, o que é bom fazer**: You should see a doctor. Negativa: shouldn't.";
const HINT_3 =
  "**have to / has to**: obrigação vinda de fora (regras, trabalho). don't / doesn't have to = não precisa (é opcional). Passado: had to.";
const HINT_4 =
  "need to + verbo = é necessário. don't need to / needn't + verbo = não é necessário.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "You ",
          after: " cross the road when the light is red.",
          options: ["mustn't", "don't have to", "needn't"],
          correctAnswer: "mustn't",
          hint: HINT,
          explanation: "Isso aí! Proibido → mustn't.",
          correction: "Quase! Proibido → **mustn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "It's Sunday. I ",
          after: " get up early.",
          options: ["mustn't", "don't have to", "must"],
          correctAnswer: "don't have to",
          hint: HINT,
          explanation: "Isso aí! Não precisa → don't have to.",
          correction: "Quase! Não precisa → **don't have to**.",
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
            ["must", "obrigação forte"],
            ["have to", "obrigação externa"],
            ["should", "conselho"],
            ["had better", "conselho forte"],
          ],
          rightOrder: [2, 3, 1, 0],
          hint: HINT_2,
          explanation: "Mandou bem! Revisão do set.",
          correction: "Esse par não combina. must = obrigação forte · have to = obrigação externa · should = conselho · had better = conselho forte.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "You should ",
          after: " (try) this cake. It's delicious!",
          answer: "try",
          hint: HINT_2,
          explanation: "Isso! should + try.",
          correction: "A resposta é **try**. should + try.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You'd better call her back.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm205S5.mp3"),
          options: [
            "You'd better call him back.",
            "You should call her back.",
            "You'd better call her back.",
          ],
          correctAnswer: "You'd better call her back.",
          hint: "Escute 'd better / should e her / him.",
          explanation: "Ótimo ouvido! “You'd better call her back.”",
          correction: "A frase é **You'd better call her back.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Nós tivemos que esperar uma hora.",
          answer: ["We", "had", "to", "wait", "an", "hour"],
          bank: ["We", "had", "to", "wait", "an", "hour", "must", "have"],
          hint: HINT_3,
          explanation: "Perfeito! “We had to wait an hour.” Passado → had to.",
          correction: "O certo é **We had to wait an hour.** Passado → had to.",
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
          after: " pay now. You can pay later.",
          options: ["mustn't", "must", "needn't"],
          correctAnswer: "needn't",
          hint: HINT_4,
          explanation: "Isso aí! Não é necessário → needn't.",
          correction: "Quase! Não é necessário → **needn't**.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "Does she ",
          after: " (have) to work tonight?",
          answer: "have",
          hint: HINT_3,
          explanation: "Isso! Does she + have to…?",
          correction: "A resposta é **have**. Does she + have to…?",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "You shouldn't spend so much money.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm205S9.mp3"),
          options: [
            "You shouldn't spend so much money.",
            "You should spend more money.",
            "You shouldn't spend so much time.",
          ],
          correctAnswer: "You shouldn't spend so much money.",
          hint: "Escute shouldn't / should e money / time.",
          explanation: "Ótimo ouvido! “You shouldn't spend so much money.”",
          correction: "A frase é **You shouldn't spend so much money.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The museum is free. You ",
          after: " buy a ticket.",
          options: ["mustn't", "don't need to", "had better"],
          correctAnswer: "don't need to",
          hint: HINT_4,
          explanation: "Isso aí! Não é necessário → don't need to. Set 13 completo! 🎉",
          correction: "Quase! Não é necessário → **don't need to**.",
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

import createLessonScreen from "../../LessonScreen";

// Final B1–B2 review (B1-B2), aula 10 (Final test): mistura de todo o B1–B2.
// Set 34 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**Zero**: if + presente, presente · First: if + presente, will · Second: if + passado, would · Third: if + had + part., would have + part. · wish + passado / past perfect / would.";
const HINT_2 =
  "**Passiva**: be + particípio (is made, was built, has been sold, will be sent). have something done. Reported speech: tempo um passo atrás, said / told me, asked if / where, told me (not) to.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "I ",
          after: " in Florida for five years.",
          options: ["live", "have lived", "am living"],
          correctAnswer: "have lived",
          hint: "**Present perfect**: experiência, resultado, até agora (I've been to Miami). Past simple com tempo definido (I went last year). Present perfect continuous: duração até agora (I've been waiting for an hour). for / since · just / already / yet.",
          explanation: "Isso aí! Até agora → have lived.",
          correction: "Quase! Até agora → **have lived**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "If I ",
          after: " more time, I'd learn to surf.",
          options: ["had", "have", "will have"],
          correctAnswer: "had",
          hint: HINT,
          explanation: "Isso aí! Second → had.",
          correction: "Quase! Second → **had**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "The museum ",
          after: " by thousands of people every year.",
          options: ["visits", "visited", "is visited"],
          correctAnswer: "is visited",
          hint: HINT_2,
          explanation: "Isso aí! Passiva → is visited.",
          correction: "Quase! Passiva → **is visited**.",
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
            ["must have", "com certeza (passado)"],
            ["used to", "hábito antigo"],
            ["going to", "plano"],
            ["unless", "a não ser que"],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap a phrase, then its meaning.",
          hint: "**Revisão geral do B1–B2**: tempos verbais, modais, condicionais, passiva, discurso indireto, orações e vocabulário gramatical.",
          explanation: "Mandou bem! Revisão final.",
          correction: "Esse par não combina. must have = com certeza (passado) · used to = hábito antigo · going to = plano · unless = a não ser que.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "By the time we got to the airport, the plane had already left.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm350S5.mp3"),
          options: [
            "By the time we got to the airport, the plane has already left.",
            "By the time we got to the airport, the plane had already left.",
            "By the time we got to the station, the train had already left.",
          ],
          correctAnswer: "By the time we got to the airport, the plane had already left.",
          hint: "Escute com atenção.",
          explanation: "Ótimo ouvido! “By the time we got to the airport, the plane had already left.”",
          correction: "A frase é **By the time we got to the airport, the plane had already left.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "I'm looking forward ",
          after: " seeing you!",
          answer: "to",
          hint: "**Comparativos**: much better, as… as, the more… the more. Quantificadores: much / many, a few / a little. Artigos: a / the / sem artigo. Phrasal verbs. Question tags e perguntas indiretas.",
          explanation: "Isso! looking forward to.",
          correction: "A resposta é **to**. looking forward to.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Eu queria ter estudado mais.",
          answer: ["I", "wish", "I", "had", "studied", "more"],
          bank: ["I", "wish", "I", "had", "studied", "more", "have", "study"],
          hint: HINT,
          explanation: "Perfeito! “I wish I had studied more.” wish + past perfect.",
          correction: "O certo é **I wish I had studied more.** wish + past perfect.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "She asked me ",
          after: " I was ready.",
          options: ["if", "that", "what"],
          correctAnswer: "if",
          hint: HINT_2,
          explanation: "Isso aí! → if.",
          correction: "Quase! → **if**.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "Despite the traffic, we arrived on time.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm350S9.mp3"),
          options: [
            "Because of the traffic, we arrived late.",
            "Despite the rain, we arrived on time.",
            "Despite the traffic, we arrived on time.",
          ],
          correctAnswer: "Despite the traffic, we arrived on time.",
          hint: "Escute Despite / Because of e traffic / rain.",
          explanation: "Ótimo ouvido! “Despite the traffic, we arrived on time.”",
          correction: "A frase é **Despite the traffic, we arrived on time.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "This time next week, I will be ",
          after: " (lie) on the beach.",
          answer: "lying",
          hint: "**will**: decisão na hora, previsão, promessa. going to: plano, evidência. Present continuous: compromisso marcado. will be + -ing: em andamento no futuro. will have + particípio: terminado até um momento.",
          explanation: "Isso! will be lying. Set 34 completo! 🎉",
          correction: "A resposta é **lying**. will be lying.",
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

import createLessonScreen from "../../LessonScreen";

// Reported speech: statements (B1-B2), aula 6 (Review): mistura das aulas 1–5.
// Set 22 do roteiro do chefe (aulas_grammarlab_B1-B2_set07a34.txt). Os 5
// tipos do Grammar Lab alternados, uma pergunta por slide. O combo e o XP
// seguem de um slide para o outro (ComboSlide). `explanation` e o texto do
// acerto (guardado, o painel de acerto nao mostra texto); `correction` e o do
// erro (aceita **destaque**).
const HINT =
  "**No discurso indireto o tempo volta um passo**: presente → passado (“I'm tired” → he said he was tired) · passado / present perfect → past perfect (“I saw it” → she said she had seen it).";
const HINT_2 =
  "**Modais mudam**: will → would · can → could · must → had to · may → might. “I'll call.” → She said she would call.";

const LESSON_SLIDES = [
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "He ",
          after: " me he was from Miami.",
          options: ["said", "says", "told"],
          correctAnswer: "told",
          hint: "**say não tem pessoa logo depois**: She said (that) she was busy. tell sempre tem pessoa: She told me (that) she was busy. Errado: ~~said me~~.",
          explanation: "Isso aí! Pessoa → told.",
          correction: "Quase! Pessoa → **told**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I'm hungry.” → She said she ",
          after: " hungry.",
          options: ["is", "was", "were"],
          correctAnswer: "was",
          hint: HINT,
          explanation: "Isso aí! am → was.",
          correction: "Quase! am → **was**.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I'll be there.” → He said he ",
          after: " be there.",
          options: ["will", "would", "can"],
          correctAnswer: "would",
          hint: HINT_2,
          explanation: "Isso aí! will → would.",
          correction: "Quase! will → **would**.",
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
            ["“I'm tired.”", "He said he was tired."],
            ["“I'll help.”", "He said he would help."],
            ["“I can't.”", "He said he couldn't."],
            ["“I did it.”", "He said he had done it."],
          ],
          rightOrder: [2, 3, 1, 0],
          instruction: "Tap the direct speech, then the reported speech.",
          hint: "**Discurso indireto**: verbo de relato (said / told me) + tempo um passo atrás + mudanças de pronome, tempo e lugar.",
          explanation: "Mandou bem! Revisão.",
          correction: "Esse par não combina. “I'm tired.” = He said he was tired. · “I'll help.” = He said he would help. · “I can't.” = He said he couldn't. · “I did it.” = He said he had done it..",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "She told me she had never seen the ocean.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm265S5.mp3"),
          options: [
            "She told me she had never seen the ocean.",
            "She told me she has never seen the ocean.",
            "She told me she had never seen the mountains.",
          ],
          correctAnswer: "She told me she had never seen the ocean.",
          hint: "Escute had / has e ocean / mountains.",
          explanation: "Ótimo ouvido! “She told me she had never seen the ocean.”",
          correction: "A frase é **She told me she had never seen the ocean.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“I'm leaving today.” → He said he was leaving that ",
          after: ".",
          answer: "day",
          hint: "**Tempo e lugar mudam**: today → that day · tomorrow → the next day · yesterday → the day before · now → then · here → there · this → that.",
          explanation: "Isso! today → that day.",
          correction: "A resposta é **day**. today → that day.",
        },
      ],
    },
  },
  {
    component: "Exercise24",
    activity: {
      questions: [
        {
          prompt: "Ela admitiu que tinha mentido.",
          answer: ["She", "admitted", "that", "she", "had", "lied"],
          bank: ["She", "admitted", "that", "she", "had", "lied", "has", "told"],
          hint: "**Verbos de relato**: explain (explicar) · promise (prometer) · admit (admitir) · mention (mencionar) · complain (reclamar) · agree (concordar). He admitted (that) he had made a mistake.",
          explanation: "Perfeito! “She admitted that she had lied.” admitted + past perfect.",
          correction: "O certo é **She admitted that she had lied.** admitted + past perfect.",
        },
      ],
    },
  },
  {
    component: "Exercise22",
    activity: {
      questions: [
        {
          before: "“I must study.” → She said she ",
          after: " to study.",
          options: ["must", "has", "had"],
          correctAnswer: "had",
          hint: HINT_2,
          explanation: "Isso aí! must → had to.",
          correction: "Quase! must → **had** to.",
        },
      ],
    },
  },
  {
    component: "Exercise25",
    activity: {
      questions: [
        {
          say: "He said he would call me the next day.",
          audioSource: require("../../../../../mp3/GL/B1-B2/Gmm265S9.mp3"),
          options: [
            "He said he will call me tomorrow.",
            "He said he would call me the next day.",
            "He said he would call me that day.",
          ],
          correctAnswer: "He said he would call me the next day.",
          hint: "Escute com atenção o final.",
          explanation: "Ótimo ouvido! “He said he would call me the next day.”",
          correction: "A frase é **He said he would call me the next day.** Use o botão 0.5× para ouvir de novo.",
        },
      ],
    },
  },
  {
    component: "Exercise27",
    activity: {
      questions: [
        {
          before: "“I've lost my ticket.” → He said he had ",
          after: " (lose) his ticket.",
          answer: "lost",
          hint: HINT,
          explanation: "Isso! had + lost. Set 22 completo! 🎉",
          correction: "A resposta é **lost**. had + lost.",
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

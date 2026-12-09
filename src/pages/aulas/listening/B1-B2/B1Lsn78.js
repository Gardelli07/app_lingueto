import createLessonScreen from "../../LessonScreen";

// Review (B1-B2), aula 3 (People and conflicts (sets 10–15)). Set 16 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é o combinado entre os vizinhos?",
          lines: [
            { who: "Owen", speaker: 0, text: "How about this: no loud music after eleven on weeknights?" },
            { who: "Neighbor", speaker: 1, text: "And midnight on weekends?" },
            { who: "Owen", speaker: 0, text: "Deal." },
            { who: "Neighbor", speaker: 1, text: "Deal." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn78S1.mp3"),
          options: [
            "No loud music after 11 on weeknights, midnight on weekends.",
            "No music at all.",
            "Music only on weekends.",
          ],
          correctAnswer: "No loud music after 11 on weeknights, midnight on weekends.",
          hint: "Ouça as duas partes do acordo.",
          explanation: "Isso! **Onze nos dias de semana, meia-noite no fim de semana**.",
          correction: "A resposta é **No loud music after 11 on weeknights, midnight on weekends.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "That's not what I meant.",
          transcript: "That's not what I **meant**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn78S2.mp3"),
          options: ["mean", "mint", "meant"],
          correctAnswer: "meant",
          hint: "Passado de mean.",
          explanation: "**That's not what I meant** = não foi isso que eu quis dizer.",
          correction: "You heard: “That's not what I **meant**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Hannah",
          say: "Oh great, another rainy weekend.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn78S3.mp3"),
          options: ["Great weather!", "Ha, movie marathon then?", "Yes, it's great."],
          correctAnswer: "Ha, movie marathon then?",
          hint: "Ela está ironizando a chuva.",
          explanation: "Propor uma alternativa com humor combina.",
          correction: "The best reply is **“Ha, movie marathon then?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I didn't mean to upset you.",
          real: "I didn't mean ta upset ya.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn78S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn78S4R.mp3"),
          options: [
            "I didn't mean to upset you.",
            "I didn't mean to upset them.",
            "I don't mean to upset you.",
          ],
          correctAnswer: "I didn't mean to upset you.",
          reductions: [["to upset", "ta upset"], ["you", "ya"]],
          hint: "To vira ta, you vira ya.",
          explanation: "Muito bem!",
          correction: "You heard: **“I didn't mean to upset you.”**",
        },
      ],
    },
  },
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "Let's agree to disagree.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn78S5.mp3"),
          options: [
            "Let's agree to this agreement.",
            "Let's agree and disagree.",
            "Let's agree to disagree.",
          ],
          correctAnswer: "Let's agree to disagree.",
          hint: "Expressão: cada um fica com sua opinião.",
          explanation: "**Agree to disagree** = concordar em discordar.",
          correction: "You heard: **“Let's agree to disagree.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "O que está acontecendo?",
          lines: [
            { who: "Kim", speaker: 0, text: "I'm sorry I snapped at you yesterday." },
            { who: "Raj", speaker: 1, text: "It's OK. We were all stressed." },
            { who: "Kim", speaker: 0, text: "Coffee? My treat." },
            { who: "Raj", speaker: 1, text: "You're on." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn78S6.mp3"),
          options: [
            "Kim is angry at Raj.",
            "Kim is apologizing to Raj.",
            "Raj is buying coffee.",
          ],
          correctAnswer: "Kim is apologizing to Raj.",
          hint: "Sorry I snapped at you.",
          explanation: "Isso! Ela está **pedindo desculpas**.",
          correction: "A resposta é **Kim is apologizing to Raj.**",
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
  storageKey: "@curso_progress_listening_A0-A1",
  nextRouteName: "Listening",
  screenName: "ListeningA0A1LessonScreen",
});

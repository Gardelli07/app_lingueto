import createLessonScreen from "../../LessonScreen";

// Idioms in context (C1-C2), aula 2 (Beating around the bush). Set 7 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "O que o Theo está fazendo?",
          lines: [
            { who: "Theo", speaker: 0, text: "So, um, I was wondering, you know, if maybe, at some point, possibly..." },
            { who: "Margot", speaker: 1, text: "Theo. Just say it." },
            { who: "Theo", speaker: 0, text: "Can I borrow your car this weekend?" },
            { who: "Margot", speaker: 1, text: "Was that so hard?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn32S1.mp3"),
          options: [
            "Telling a joke.",
            "Beating around the bush before asking a favor.",
            "Apologizing.",
            "Offering help.",
          ],
          correctAnswer: "Beating around the bush before asking a favor.",
          hint: "Muitos rodeios antes do pedido.",
          explanation: "Isso! Está **enrolando** antes de pedir um favor.",
          correction: "A resposta é **Beating around the bush before asking a favor.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Theo finalmente pede?",
          lines: [
            { who: "Theo", speaker: 0, text: "So, um, I was wondering, you know, if maybe, at some point, possibly..." },
            { who: "Margot", speaker: 1, text: "Theo. Just say it." },
            { who: "Theo", speaker: 0, text: "Can I borrow your car this weekend?" },
            { who: "Margot", speaker: 1, text: "Was that so hard?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn32S2.mp3"),
          options: ["To borrow money.", "A date.", "A day off.", "To borrow her car."],
          correctAnswer: "To borrow her car.",
          hint: "Ouça a pergunta final.",
          explanation: "Isso! **Pegar o carro emprestado**.",
          correction: "A resposta é **To borrow her car.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Margot reage?",
          lines: [
            { who: "Theo", speaker: 0, text: "So, um, I was wondering, you know, if maybe, at some point, possibly..." },
            { who: "Margot", speaker: 1, text: "Theo. Just say it." },
            { who: "Theo", speaker: 0, text: "Can I borrow your car this weekend?" },
            { who: "Margot", speaker: 1, text: "Was that so hard?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn32S3.mp3"),
          options: [
            "She's angry.",
            "She refuses immediately.",
            "She's amused by his hesitation.",
            "She's confused.",
          ],
          correctAnswer: "She's amused by his hesitation.",
          hint: "Ela ri e brinca.",
          explanation: "Isso! Ela **acha graça**.",
          correction: "A resposta é **She's amused by his hesitation.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Margot",
          say: "Just get to the point.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn32S4.mp3"),
          options: [
            "The point is sharp.",
            "Fine. I need a favor.",
            "I'm getting there physically.",
            "Points are good.",
          ],
          correctAnswer: "Fine. I need a favor.",
          hint: "Get to the point = ir direto ao assunto.",
          explanation: "Ir direto ao ponto atende o pedido dela.",
          correction: "The best reply is **“Fine. I need a favor.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Just spit it out.",
          transcript: "Just **spit** it out.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn32S5.mp3"),
          options: ["spit", "split", "sit"],
          correctAnswer: "spit",
          hint: "Spit it out = desembucha.",
          explanation: "**Spit it out** = fala logo.",
          correction: "You heard: “Just **spit** it out.”",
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
          say: "Cut to the chase.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn32S6.mp3"),
          options: [
            "Cut to the case.",
            "Cut the chase.",
            "Cut to the cheese.",
            "Cut to the chase.",
          ],
          correctAnswer: "Cut to the chase.",
          hint: "Cut to the chase = ir direto ao ponto.",
          explanation: "**Cut to the chase** = vamos ao que interessa.",
          correction: "You heard: **“Cut to the chase.”**",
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

import createLessonScreen from "../../LessonScreen";

// Renting an apartment (B1-B2), aula 4 (You can / can't have pets). Set 2 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Can/can't: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "You can't have dogs, but cats are fine.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn09S1.mp3"),
          options: [
            "You can't have dogs, but cats are fine.",
            "You can have dogs, but cats aren't fine.",
            "You can't have dogs or cats.",
          ],
          correctAnswer: "You can't have dogs, but cats are fine.",
          hint: "Ouça can't e but.",
          explanation: "Cachorro **não**, gato **sim**.",
          correction: "You heard: **“You can't have dogs, but cats are fine.”**",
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
          say: "You can paint the walls.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn09S2.mp3"),
          options: [
            "You can't paint the walls.",
            "You can paint the halls.",
            "You can paint the walls.",
          ],
          correctAnswer: "You can paint the walls.",
          hint: "O can fraco é permissão.",
          explanation: "**You can paint** = pode pintar.",
          correction: "You heard: **“You can paint the walls.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You can't smoke on the balcony.",
          transcript: "You **can't** smoke on the balcony.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn09S3.mp3"),
          options: ["can", "can't", "cat"],
          correctAnswer: "can't",
          hint: "É uma proibição.",
          explanation: "**Can't smoke** = não pode fumar.",
          correction: "You heard: “You **can't** smoke on the balcony.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can't afford that much.",
          transcript: "I can't **afford** that much.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn09S4.mp3"),
          options: ["afford", "offered", "effort"],
          correctAnswer: "afford",
          hint: "Quer dizer ter dinheiro para pagar.",
          explanation: "**Can't afford** = não posso pagar.",
          correction: "You heard: “I can't **afford** that much.”",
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
          say: "We can move in this weekend.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn09S5.mp3"),
          options: [
            "We can't move in this weekend.",
            "We can move it this weekend.",
            "We can move in this weekend.",
          ],
          correctAnswer: "We can move in this weekend.",
          hint: "Ouça can e move in.",
          explanation: "**Move in** = mudar-se para.",
          correction: "You heard: **“We can move in this weekend.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Carlos pode fazer?",
          lines: [
            { who: "Carlos", speaker: 0, text: "Can I put shelves on the walls?" },
            { who: "Landlord", speaker: 1, text: "You can, but you can't use nails." },
            { who: "Carlos", speaker: 0, text: "So what can I use?" },
            { who: "Landlord", speaker: 1, text: "Adhesive hooks are fine." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn09S6.mp3"),
          options: [
            "Use nails for the shelves.",
            "Put shelves up without nails.",
            "Nothing on the walls.",
          ],
          correctAnswer: "Put shelves up without nails.",
          hint: "Ouça can e can't na resposta.",
          explanation: "Isso! Prateleiras **sim**, pregos **não**.",
          correction: "A resposta é **Put shelves up without nails.**",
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

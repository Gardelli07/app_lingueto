import createLessonScreen from "../../LessonScreen";

// Accents of the english-speaking world (C1-C2), aula 2 (Australian English). Set 15 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Sobre o que eles estão falando?",
          lines: [
            { who: "Jack", speaker: 0, text: "G'day! We're having a barbie this arvo. You keen?" },
            { who: "Ana", speaker: 1, text: "A barbie?" },
            { who: "Jack", speaker: 0, text: "Barbecue! At my place, around four." },
            { who: "Ana", speaker: 1, text: "Oh! I'd love to." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn72S1.mp3"),
          options: [
            "A toy doll.",
            "A work meeting.",
            "A beach trip.",
            "An invitation to a barbecue.",
          ],
          correctAnswer: "An invitation to a barbecue.",
          hint: "Barbie = barbecue.",
          explanation: "Isso! **Convite para um churrasco**.",
          correction: "A resposta é **An invitation to a barbecue.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quando é o churrasco?",
          lines: [
            { who: "Jack", speaker: 0, text: "G'day! We're having a barbie this arvo. You keen?" },
            { who: "Ana", speaker: 1, text: "A barbie?" },
            { who: "Jack", speaker: 0, text: "Barbecue! At my place, around four." },
            { who: "Ana", speaker: 1, text: "Oh! I'd love to." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn72S2.mp3"),
          options: [
            "Tomorrow morning.",
            "Tonight at nine.",
            "Next weekend.",
            "This afternoon, around four.",
          ],
          correctAnswer: "This afternoon, around four.",
          hint: "Arvo = afternoon.",
          explanation: "Isso! **Hoje à tarde, por volta das quatro**.",
          correction: "A resposta é **This afternoon, around four.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que significa keen?",
          lines: [
            { who: "Jack", speaker: 0, text: "G'day! We're having a barbie this arvo. You keen?" },
            { who: "Ana", speaker: 1, text: "A barbie?" },
            { who: "Jack", speaker: 0, text: "Barbecue! At my place, around four." },
            { who: "Ana", speaker: 1, text: "Oh! I'd love to." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn72S3.mp3"),
          options: ["Hungry.", "Busy.", "Interested, up for it.", "Tired."],
          correctAnswer: "Interested, up for it.",
          hint: "Keen = a fim.",
          explanation: "Isso! **Keen** = a fim, interessado.",
          correction: "A resposta é **Interested, up for it.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Jack",
          say: "No worries, mate. Bring a plate.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn72S4.mp3"),
          options: [
            "I'll bring an empty plate.",
            "Sure! Should I bring a salad?",
            "Plates are round.",
            "Worries?",
          ],
          correctAnswer: "Sure! Should I bring a salad?",
          hint: "Bring a plate = levar um prato de comida.",
          explanation: "Perguntar o que levar mostra que entendeu.",
          correction: "The best reply is **“Sure! Should I bring a salad?”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "No worries, mate.",
          transcript: "No worries, **mate**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn72S5.mp3"),
          options: ["mat", "meet", "mate"],
          correctAnswer: "mate",
          hint: "Mate = amigo.",
          explanation: "**Mate** = parceiro, amigo.",
          correction: "You heard: “No worries, **mate**.”",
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
          say: "She'll be right.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn72S6.mp3"),
          options: [
            "She'll be right.",
            "She'll be right back.",
            "She'll be white.",
            "She'd be right.",
          ],
          correctAnswer: "She'll be right.",
          hint: "Expressão australiana: vai dar certo.",
          explanation: "**She'll be right** = vai ficar tudo bem.",
          correction: "You heard: **“She'll be right.”**",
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

import createLessonScreen from "../../LessonScreen";

// Sarcasm & humor (C1-C2), aula 1 (Oh, brilliant. (sarcasm)). Set 6 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Callum quer dizer?",
          lines: [
            { who: "Ava", speaker: 0, text: "I left the keys inside the car." },
            { who: "Callum", speaker: 1, text: "Oh, brilliant. Just brilliant." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn26S1.mp3"),
          options: [
            "It's a terrible situation.",
            "Ava did something smart.",
            "He's happy.",
            "He has spare keys.",
          ],
          correctAnswer: "It's a terrible situation.",
          hint: "Brilliant com ironia.",
          explanation: "Isso! **Péssima situação**.",
          correction: "A resposta é **It's a terrible situation.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A Ava está sendo sincera?",
          lines: [
            { who: "Callum", speaker: 0, text: "I finished your report for you." },
            { who: "Ava", speaker: 1, text: "Brilliant! You're a lifesaver." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn26S2.mp3"),
          options: [
            "No, she's sarcastic.",
            "Yes, she's genuinely grateful.",
            "She's angry.",
            "She's confused.",
          ],
          correctAnswer: "Yes, she's genuinely grateful.",
          hint: "Lifesaver e o tom.",
          explanation: "Isso! Ela está **genuinamente grata**.",
          correction: "A resposta é **Yes, she's genuinely grateful.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Callum quer dizer?",
          lines: [
            { who: "Ava", speaker: 0, text: "The meeting got moved to Saturday morning." },
            { who: "Callum", speaker: 1, text: "Lovely. My favorite way to spend a weekend." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn26S3.mp3"),
          options: [
            "He's unhappy about it.",
            "He loves Saturday meetings.",
            "He'll skip the meeting.",
            "He's being sincere.",
          ],
          correctAnswer: "He's unhappy about it.",
          hint: "Lovely e favorite com tom seco.",
          explanation: "Isso! Ele **não gostou** nada.",
          correction: "A resposta é **He's unhappy about it.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Ava",
          say: "Oh great, it's raining. Perfect day for a picnic.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn26S4.mp3"),
          options: ["Yes, perfect!", "Great day!", "I love picnics.", "Indoor picnic, then?"],
          correctAnswer: "Indoor picnic, then?",
          hint: "Ela está ironizando.",
          explanation: "Responder com humor alivia.",
          correction: "The best reply is **“Indoor picnic, then?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Callum",
          say: "Well, that went well.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn26S5.mp3"),
          options: [
            "Yes, very well!",
            "It went.",
            "Could've been worse... I think.",
            "Well is a word.",
          ],
          correctAnswer: "Could've been worse... I think.",
          hint: "Ele ironiza um fracasso.",
          explanation: "Entrar na brincadeira é natural.",
          correction: "The best reply is **“Could've been worse... I think.”**",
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
          say: "Oh, that's just what I needed.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn26S6.mp3"),
          options: [
            "Oh, that's just what I wanted.",
            "Oh, that's just what I needed.",
            "Oh, that's not what I needed.",
            "Oh, that's just what I need.",
          ],
          correctAnswer: "Oh, that's just what I needed.",
          hint: "Frase clássica de ironia.",
          explanation: "**Just what I needed** (com ironia) = era o que me faltava.",
          correction: "You heard: **“Oh, that's just what I needed.”**",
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

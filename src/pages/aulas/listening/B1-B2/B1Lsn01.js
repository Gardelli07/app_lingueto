import createLessonScreen from "../../LessonScreen";

// Job interview (B1-B2), aula 1 (The interview from start to finish). Set 1 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Laura quer sair do emprego atual?",
          lines: [
            { who: "Mr. Grant", speaker: 0, text: "So, why do you want to leave your current job?" },
            { who: "Laura", speaker: 1, text: "Honestly, I've been there five years and I'm ready for a new challenge." },
            { who: "Mr. Grant", speaker: 0, text: "I see. And what do you know about our company?" },
            { who: "Laura", speaker: 1, text: "You're growing fast, and I'd love to be part of that." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn01S1.mp3"),
          options: [
            "She doesn't like her boss.",
            "Her salary is too low.",
            "She wants a new challenge.",
          ],
          correctAnswer: "She wants a new challenge.",
          hint: "Ouça o que ela diz depois de Honestly.",
          explanation: "Isso! **I'm ready for a new challenge** = estou pronta para um novo desafio.",
          correction: "A resposta é **She wants a new challenge.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I've been working in sales since 2019.",
          transcript: "I've been working in sales **since** 2019.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn01S2.mp3"),
          options: ["sense", "since", "science"],
          correctAnswer: "since",
          hint: "Indica o ponto de partida no tempo.",
          explanation: "**Since 2019** = desde 2019.",
          correction: "You heard: “I've been working in sales **since** 2019.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Mr. Grant",
          say: "What would you say is your biggest weakness?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn01S3.mp3"),
          options: [
            "I sometimes take on too much, but I'm learning to delegate.",
            "I don't have any weaknesses at all.",
            "I worked there for five years.",
          ],
          correctAnswer: "I sometimes take on too much, but I'm learning to delegate.",
          hint: "Uma boa resposta admite algo e mostra que você está melhorando.",
          explanation: "Admitir um ponto fraco e mostrar o que você faz para melhorar é a resposta clássica.",
          correction: "The best reply is **“I sometimes take on too much, but I'm learning to delegate.”**",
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
          question: "Em que momento da entrevista eles estão?",
          lines: [
            { who: "Mr. Grant", speaker: 0, text: "Well, that's all from me. Do you have any questions for us?" },
            { who: "Laura", speaker: 1, text: "Yes, actually. What does a typical day look like in this role?" },
            { who: "Mr. Grant", speaker: 0, text: "Good question. Mostly meetings with clients." },
            { who: "Laura", speaker: 1, text: "That sounds great." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn01S4.mp3"),
          options: [
            "At the very beginning.",
            "In the middle of a test.",
            "At the end of the interview.",
          ],
          correctAnswer: "At the end of the interview.",
          hint: "Ele diz that's all from me.",
          explanation: "Isso! **That's all from me** indica o **fim da entrevista**.",
          correction: "A resposta é **At the end of the interview.**",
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
          say: "We'll be in touch by Friday.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn01S5.mp3"),
          options: [
            "We'll be in touch on Friday.",
            "We'll be in touch by Friday.",
            "We'll keep in touch by Friday.",
          ],
          correctAnswer: "We'll be in touch by Friday.",
          hint: "Ouça a preposição antes do dia.",
          explanation: "**By Friday** = até sexta-feira.",
          correction: "You heard: **“We'll be in touch by Friday.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to have to think about it.",
          real: "I'm gonna hafta think about it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn01S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn01S6R.mp3"),
          options: [
            "I'm going to have to think about it.",
            "I'm going to think about it.",
            "I have to think about it now.",
          ],
          correctAnswer: "I'm going to have to think about it.",
          reductions: [["going to", "gonna"], ["have to", "hafta"]],
          hint: "Duas reduções seguidas: gonna e hafta.",
          explanation: "Ótimo! **Gonna hafta** = going to have to.",
          correction: "You heard: **“I'm going to have to think about it.”**",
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

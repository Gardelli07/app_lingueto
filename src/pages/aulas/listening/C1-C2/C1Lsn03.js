import createLessonScreen from "../../LessonScreen";

// Negotiating salary (C1-C2), aula 3 (The counteroffer). Set 1 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "O que está acontecendo?",
          lines: [
            { who: "Boss", speaker: 0, text: "I heard you got an offer from Brightline." },
            { who: "Rachel", speaker: 1, text: "I did. Honestly, I wasn't looking, but they reached out." },
            { who: "Boss", speaker: 0, text: "We don't want to lose you. We can match their salary and give you the team lead title." },
            { who: "Rachel", speaker: 1, text: "That's... very tempting." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn03S1.mp3"),
          options: [
            "She's being fired.",
            "Her current company is making a counteroffer.",
            "She's applying to Brightline.",
            "Her boss is resigning.",
          ],
          correctAnswer: "Her current company is making a counteroffer.",
          hint: "We can match their salary.",
          explanation: "Isso! É uma **contraproposta** da empresa atual.",
          correction: "A resposta é **Her current company is making a counteroffer.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o chefe oferece além do salário?",
          lines: [
            { who: "Boss", speaker: 0, text: "I heard you got an offer from Brightline." },
            { who: "Rachel", speaker: 1, text: "I did. Honestly, I wasn't looking, but they reached out." },
            { who: "Boss", speaker: 0, text: "We don't want to lose you. We can match their salary and give you the team lead title." },
            { who: "Rachel", speaker: 1, text: "That's... very tempting." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn03S2.mp3"),
          options: [
            "The team lead title.",
            "Extra vacation.",
            "A company car.",
            "Stock options.",
          ],
          correctAnswer: "The team lead title.",
          hint: "Ouça and give you.",
          explanation: "Isso! **Team lead title**.",
          correction: "A resposta é **The team lead title.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como a Rachel recebeu a outra oferta?",
          lines: [
            { who: "Boss", speaker: 0, text: "I heard you got an offer from Brightline." },
            { who: "Rachel", speaker: 1, text: "I did. Honestly, I wasn't looking, but they reached out." },
            { who: "Boss", speaker: 0, text: "We don't want to lose you. We can match their salary and give you the team lead title." },
            { who: "Rachel", speaker: 1, text: "That's... very tempting." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn03S3.mp3"),
          options: [
            "She applied online.",
            "A friend referred her.",
            "Her boss told her about it.",
            "Brightline contacted her.",
          ],
          correctAnswer: "Brightline contacted her.",
          hint: "They reached out.",
          explanation: "Isso! **A Brightline a procurou**.",
          correction: "A resposta é **Brightline contacted her.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Boss",
          say: "Can you give me until Friday to put it in writing?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn03S4.mp3"),
          options: [
            "Friday is writing.",
            "No, I'm leaving today.",
            "Sure, but I owe Brightline an answer by Monday.",
            "I wrote it Friday.",
          ],
          correctAnswer: "Sure, but I owe Brightline an answer by Monday.",
          hint: "Ele pede tempo.",
          explanation: "Aceitar e informar seu prazo é profissional.",
          correction: "The best reply is **“Sure, but I owe Brightline an answer by Monday.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We can match their salary.",
          transcript: "We can **match** their salary.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn03S5.mp3"),
          options: ["match", "much", "mash"],
          correctAnswer: "match",
          hint: "Match = igualar.",
          explanation: "**Match** = igualar a oferta.",
          correction: "You heard: “We can **match** their salary.”",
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
          say: "I'm torn between the two offers.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn03S6.mp3"),
          options: [
            "I'm torn between the two offers.",
            "I'm torn between the two officers.",
            "I'm born between the two offers.",
            "I'm turning between the two offers.",
          ],
          correctAnswer: "I'm torn between the two offers.",
          hint: "Torn = dividido.",
          explanation: "**Torn between** = dividido entre.",
          correction: "You heard: **“I'm torn between the two offers.”**",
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

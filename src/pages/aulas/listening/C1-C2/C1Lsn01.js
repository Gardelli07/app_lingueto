import createLessonScreen from "../../LessonScreen";

// Negotiating salary (C1-C2), aula 1 (The negotiation). Set 1 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Rachel quer dizer com a última fala?",
          lines: [
            { who: "HR", speaker: 0, text: "We're prepared to offer ninety-five, which is quite generous for this level." },
            { who: "Rachel", speaker: 1, text: "I appreciate that. Based on my research, though, the market rate is closer to one-ten." },
            { who: "HR", speaker: 0, text: "That's a significant gap." },
            { who: "Rachel", speaker: 1, text: "It is, but I'm confident I'll bring that value within the first year." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn01S1.mp3"),
          options: [
            "She's accepting ninety-five.",
            "She's withdrawing from the process.",
            "She's asking for a lower title.",
            "She's holding firm and justifying a higher salary.",
          ],
          correctAnswer: "She's holding firm and justifying a higher salary.",
          hint: "Ela não aceita e explica por quê.",
          explanation: "Exato! Ela **mantém a posição** e justifica o valor.",
          correction: "A resposta é **She's holding firm and justifying a higher salary.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Is there any wiggle room on the base salary?",
          transcript: "Is there any **wiggle** room on the base salary?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn01S2.mp3"),
          options: ["wriggle", "wiggle", "giggle"],
          correctAnswer: "wiggle",
          hint: "Wiggle room = margem de negociação.",
          explanation: "**Wiggle room** = margem para negociar.",
          correction: "You heard: “Is there any **wiggle** room on the base salary?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "HR",
          say: "One-ten isn't possible, but we could add a signing bonus.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn01S3.mp3"),
          options: [
            "A bonus is a sign.",
            "What figure did you have in mind for the bonus?",
            "I'll sign anything.",
            "No, one-ten is possible.",
          ],
          correctAnswer: "What figure did you have in mind for the bonus?",
          hint: "Ela oferece uma alternativa. Continue negociando.",
          explanation: "Perguntar o valor mantém a negociação aberta.",
          correction: "The best reply is **“What figure did you have in mind for the bonus?”**",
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
          question: "Em que ponto está a negociação?",
          lines: [
            { who: "HR", speaker: 0, text: "So we're agreed on one-oh-five plus a five-thousand signing bonus?" },
            { who: "Rachel", speaker: 1, text: "And the extra week of vacation we discussed." },
            { who: "HR", speaker: 0, text: "Yes, I'll put that in writing." },
            { who: "Rachel", speaker: 1, text: "Then we have a deal." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn01S4.mp3"),
          options: [
            "They've reached an agreement.",
            "Negotiations have broken down.",
            "They haven't started yet.",
            "Rachel is rejecting the offer.",
          ],
          correctAnswer: "They've reached an agreement.",
          hint: "We have a deal.",
          explanation: "Isso! Eles **chegaram a um acordo**.",
          correction: "A resposta é **They've reached an agreement.**",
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
          say: "I'd need to see that in writing.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn01S5.mp3"),
          options: [
            "I'd need to see that in rising.",
            "I need to see that in writing.",
            "I'd need to see that in writing.",
            "I'd need to sign that in writing.",
          ],
          correctAnswer: "I'd need to see that in writing.",
          hint: "Ouça I'd need e o verbo.",
          explanation: "**In writing** = por escrito.",
          correction: "You heard: **“I'd need to see that in writing.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "We're going to have to run it by the director.",
          real: "We're gonna hafta run it by the director.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn01S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn01S6R.mp3"),
          options: [
            "We're going to run it with the director.",
            "We have to run it past the director.",
            "We're going to have to run it by the director.",
            "We're going to have to run by the director.",
          ],
          correctAnswer: "We're going to have to run it by the director.",
          reductions: [["going to", "gonna"], ["have to", "hafta"]],
          hint: "Gonna hafta; run it by = consultar.",
          explanation: "**Run it by** = consultar alguém.",
          correction: "You heard: **“We're going to have to run it by the director.”**",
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

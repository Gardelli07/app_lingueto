import createLessonScreen from "../../LessonScreen";

// Negotiating salary (C1-C2), aula 5 (Review of the set). Set 1 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Rachel recusou a oferta?",
          lines: [
            { who: "Rachel", speaker: 0, text: "I've decided to stay, actually." },
            { who: "Recruiter", speaker: 1, text: "Can I ask what tipped the scales?" },
            { who: "Rachel", speaker: 0, text: "The money was better at Brightline, but the culture here is something I'm not willing to give up." },
            { who: "Recruiter", speaker: 1, text: "Fair enough." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn05S1.mp3"),
          options: [
            "The money was worse.",
            "Her boss threatened her.",
            "She didn't like the commute.",
            "She values the culture more than the money.",
          ],
          correctAnswer: "She values the culture more than the money.",
          hint: "Ouça but the culture.",
          explanation: "Isso! Ela valoriza mais a **cultura** da empresa.",
          correction: "A resposta é **She values the culture more than the money.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "What tipped the scales?",
          transcript: "What tipped the **scales**?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn05S2.mp3"),
          options: ["scales", "skills", "sales"],
          correctAnswer: "scales",
          hint: "Tip the scales = desempatar.",
          explanation: "**Tip the scales** = ser o fator decisivo.",
          correction: "You heard: “What tipped the **scales**?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Recruiter",
          say: "If anything changes, you know where to find me.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn05S3.mp3"),
          options: [
            "I'll find you.",
            "Absolutely. I'll keep you posted.",
            "Nothing changes.",
            "Where are you?",
          ],
          correctAnswer: "Absolutely. I'll keep you posted.",
          hint: "Ela deixa a porta aberta.",
          explanation: "**I'll keep you posted** = te mantenho informado.",
          correction: "The best reply is **“Absolutely. I'll keep you posted.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm not going to lie, it was a tough call.",
          real: "I'm not gonna lie, it was a tough call.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn05S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn05S4R.mp3"),
          options: [
            "I'm not going to lie, it was a tough call.",
            "I'm not going to lie, it was a tough fall.",
            "I won't lie, it was a tough call.",
            "I'm not lying, it was a tough call.",
          ],
          correctAnswer: "I'm not going to lie, it was a tough call.",
          reductions: [["going to", "gonna"]],
          hint: "Not gonna lie = sendo sincero.",
          explanation: "**Tough call** = decisão difícil.",
          correction: "You heard: **“I'm not going to lie, it was a tough call.”**",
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
          say: "The offer's contingent on a background check.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn05S5.mp3"),
          options: [
            "The offer's contingent on a background chat.",
            "The offer's continuing with a background check.",
            "The offer's contingent on a background check.",
            "The offer's contingent on a bank check.",
          ],
          correctAnswer: "The offer's contingent on a background check.",
          hint: "Contingent on = condicionada a.",
          explanation: "**Contingent on** = condicionada a.",
          correction: "You heard: **“The offer's contingent on a background check.”**",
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
          question: "Qual é o clima da conversa?",
          lines: [
            { who: "Rachel", speaker: 0, text: "So, um, about the raise we discussed..." },
            { who: "Boss", speaker: 1, text: "Approved. Starting next month. You earned it." },
            { who: "Rachel", speaker: 0, text: "Really?" },
            { who: "Boss", speaker: 1, text: "Really." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn05S6.mp3"),
          options: [
            "Bad news: she was fired.",
            "They're arguing.",
            "Good news: the raise was approved.",
            "The raise was denied.",
          ],
          correctAnswer: "Good news: the raise was approved.",
          hint: "Approved.",
          explanation: "Isso! O **aumento foi aprovado**.",
          correction: "A resposta é **Good news: the raise was approved.**",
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

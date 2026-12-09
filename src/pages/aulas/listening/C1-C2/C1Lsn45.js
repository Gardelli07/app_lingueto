import createLessonScreen from "../../LessonScreen";

// Legal & contracts (C1-C2), aula 5 (Review of the set). Set 9 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que diz a garantia?",
          lines: [
            { who: "Agent", speaker: 0, text: "The warranty covers manufacturing defects for two years." },
            { who: "Marcus", speaker: 1, text: "And accidental damage?" },
            { who: "Agent", speaker: 0, text: "That's not covered, unless you buy the extended plan." },
            { who: "Marcus", speaker: 1, text: "Of course." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn45S1.mp3"),
          options: [
            "Everything for 2 years.",
            "Accidental damage only.",
            "Nothing at all.",
            "Defects for 2 years; no accidental damage.",
          ],
          correctAnswer: "Defects for 2 years; no accidental damage.",
          hint: "Ouça covers e not covered.",
          explanation: "Isso! **Defeitos por 2 anos**, mas não danos acidentais.",
          correction: "A resposta é **Defects for 2 years; no accidental damage.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's null and void.",
          transcript: "It's null and **void**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn45S2.mp3"),
          options: ["avoid", "voice", "void"],
          correctAnswer: "void",
          hint: "Null and void = nulo.",
          explanation: "**Null and void** = nulo, sem validade.",
          correction: "You heard: “It's null and **void**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Lawyer",
          say: "Do you understand what you're signing?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn45S3.mp3"),
          options: [
            "I'm signing.",
            "Mostly. Could you explain clause nine again?",
            "Understand is a word.",
            "No, sign it for me.",
          ],
          correctAnswer: "Mostly. Could you explain clause nine again?",
          hint: "Ela confirma o entendimento.",
          explanation: "Pedir esclarecimento antes de assinar é sábio.",
          correction: "The best reply is **“Mostly. Could you explain clause nine again?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I should have gotten it in writing.",
          real: "I shoulda gotten it in writing.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn45S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn45S4R.mp3"),
          options: [
            "I should have gotten it in writing.",
            "I should get it in writing.",
            "I could have gotten it in writing.",
            "I should have gotten it in print.",
          ],
          correctAnswer: "I should have gotten it in writing.",
          reductions: [["should have", "shoulda"]],
          hint: "Shoulda.",
          explanation: "Muito bem!",
          correction: "You heard: **“I should have gotten it in writing.”**",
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
          say: "Read it before you sign on the dotted line.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn45S5.mp3"),
          options: [
            "Read it before you sign on the dotted lane.",
            "Read it after you sign on the dotted line.",
            "Read it before you sign on the dotted line.",
            "Read it before you sign the dotted line.",
          ],
          correctAnswer: "Read it before you sign on the dotted line.",
          hint: "Dotted line = linha de assinatura.",
          explanation: "**Sign on the dotted line** = assinar.",
          correction: "You heard: **“Read it before you sign on the dotted line.”**",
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
            { who: "Judge", speaker: 0, text: "Has the jury reached a verdict?" },
            { who: "Juror", speaker: 1, text: "We have, Your Honor." },
            { who: "Judge", speaker: 0, text: "Please read it." },
            { who: "Juror", speaker: 1, text: "We find the defendant not guilty." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn45S6.mp3"),
          options: [
            "A contract is being signed.",
            "A job interview.",
            "A verdict is being announced in court.",
            "A police interview.",
          ],
          correctAnswer: "A verdict is being announced in court.",
          hint: "Verdict, Your Honor.",
          explanation: "Isso! Um **veredito no tribunal**.",
          correction: "A resposta é **A verdict is being announced in court.**",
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

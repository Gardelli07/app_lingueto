import createLessonScreen from "../../LessonScreen";

// Medical conversations (C1-C2), aula 5 (Review of the set). Set 10 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a médica pede para o Marcus fazer?",
          lines: [
            { who: "Doctor", speaker: 0, text: "Your blood pressure is borderline. I want you to monitor it at home for two weeks." },
            { who: "Marcus", speaker: 1, text: "Every day?" },
            { who: "Doctor", speaker: 0, text: "Twice a day, morning and evening." },
            { who: "Marcus", speaker: 1, text: "Got it." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn50S1.mp3"),
          options: [
            "Start medication.",
            "Come back tomorrow.",
            "Monitor his blood pressure twice a day.",
            "Stop exercising.",
          ],
          correctAnswer: "Monitor his blood pressure twice a day.",
          hint: "Monitor e twice a day.",
          explanation: "Isso! **Medir a pressão duas vezes ao dia**.",
          correction: "A resposta é **Monitor his blood pressure twice a day.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's borderline high.",
          transcript: "It's borderline **high**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn50S2.mp3"),
          options: ["hi", "hide", "high"],
          correctAnswer: "high",
          hint: "Ouça a última palavra.",
          explanation: "**Borderline high** = no limite, um pouco alta.",
          correction: "You heard: “It's borderline **high**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Doctor",
          say: "Any side effects from the new medication?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn50S3.mp3"),
          options: [
            "Some dizziness in the first few days, but it's gone now.",
            "Side effects are on the side.",
            "New is new.",
            "Medication is good.",
          ],
          correctAnswer: "Some dizziness in the first few days, but it's gone now.",
          hint: "Ela pergunta sobre efeitos colaterais.",
          explanation: "Relatar com detalhes ajuda o médico.",
          correction: "The best reply is **“Some dizziness in the first few days, but it's gone now.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You should have come in sooner.",
          real: "You shoulda come in sooner.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn50S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn50S4R.mp3"),
          options: [
            "You should come in sooner.",
            "You should have come in sooner.",
            "You could have come in sooner.",
            "You should have come in later.",
          ],
          correctAnswer: "You should have come in sooner.",
          reductions: [["should have", "shoulda"]],
          hint: "Shoulda.",
          explanation: "Muito bem!",
          correction: "You heard: **“You should have come in sooner.”**",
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
          say: "The prognosis is excellent.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn50S5.mp3"),
          options: [
            "The diagnosis is excellent.",
            "The prognosis is excessive.",
            "The prognosis is excellent.",
            "The prognosis was excellent.",
          ],
          correctAnswer: "The prognosis is excellent.",
          hint: "Prognosis = prognóstico.",
          explanation: "**Prognosis** = prognóstico.",
          correction: "You heard: **“The prognosis is excellent.”**",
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
            { who: "Nurse", speaker: 0, text: "Can you tell me your full name and date of birth?" },
            { who: "Vera", speaker: 1, text: "Vera Lopes, May third, nineteen eighty." },
            { who: "Nurse", speaker: 0, text: "And which arm do you prefer?" },
            { who: "Vera", speaker: 1, text: "Left, please." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn50S6.mp3"),
          options: [
            "Vera is booking a flight.",
            "A nurse is preparing to draw blood.",
            "Vera is at a bank.",
            "Vera is getting a haircut.",
          ],
          correctAnswer: "A nurse is preparing to draw blood.",
          hint: "Which arm do you prefer?",
          explanation: "Isso! A enfermeira vai **colher sangue**.",
          correction: "A resposta é **A nurse is preparing to draw blood.**",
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

import createLessonScreen from "../../LessonScreen";

// Tech & startups (C1-C2), aula 1 (The product launch). Set 14 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que aconteceu no lançamento?",
          lines: [
            { who: "CTO", speaker: 0, text: "The servers crashed twenty minutes after launch." },
            { who: "CEO", speaker: 1, text: "Because of the traffic?" },
            { who: "CTO", speaker: 0, text: "Ten times what we expected. Good problem, bad timing." },
            { who: "CEO", speaker: 1, text: "How long to fix?" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn66S1.mp3"),
          options: [
            "Nobody used the app.",
            "The app was hacked.",
            "The launch was canceled.",
            "Traffic was far higher than expected and servers crashed.",
          ],
          correctAnswer: "Traffic was far higher than expected and servers crashed.",
          hint: "Ten times what we expected.",
          explanation: "Isso! **Tráfego muito acima do esperado**.",
          correction: "A resposta é **Traffic was far higher than expected and servers crashed.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We need to scale up fast.",
          transcript: "We need to **scale** up fast.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn66S2.mp3"),
          options: ["scare", "scalp", "scale"],
          correctAnswer: "scale",
          hint: "Scale up = aumentar a capacidade.",
          explanation: "**Scale up** = escalar.",
          correction: "You heard: “We need to **scale** up fast.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "CEO",
          say: "What's our ETA on a fix?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn66S3.mp3"),
          options: [
            "About two hours, if nothing else breaks.",
            "ETA is a word.",
            "Fix is fixed.",
            "Now.",
          ],
          correctAnswer: "About two hours, if nothing else breaks.",
          hint: "ETA = previsão.",
          explanation: "Dar uma estimativa com ressalva é realista.",
          correction: "The best reply is **“About two hours, if nothing else breaks.”**",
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
          question: "Qual é o clima da equipe?",
          lines: [
            { who: "CTO", speaker: 0, text: "We're back up!" },
            { who: "Dev", speaker: 1, text: "And sign-ups are still climbing." },
            { who: "CTO", speaker: 0, text: "Best worst day ever." },
            { who: "Dev", speaker: 1, text: "Pizza's on me." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn66S4.mp3"),
          options: ["Defeated.", "Relieved and excited.", "Angry.", "Bored."],
          correctAnswer: "Relieved and excited.",
          hint: "We're back up e best worst day ever.",
          explanation: "Isso! **Aliviados e animados**.",
          correction: "A resposta é **Relieved and excited.**",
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
          say: "We went live at nine sharp.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn66S5.mp3"),
          options: [
            "We went live at nine thirty.",
            "We go live at nine sharp.",
            "We went live at nine sharp.",
            "We went live at five sharp.",
          ],
          correctAnswer: "We went live at nine sharp.",
          hint: "Sharp = em ponto.",
          explanation: "**Went live** = entrou no ar.",
          correction: "You heard: **“We went live at nine sharp.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "It's going to be a long night.",
          real: "It's gonna be a long night.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn66S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn66S6R.mp3"),
          options: [
            "It's going to be a long fight.",
            "It's going to be a long night.",
            "It'll be a long night.",
            "It's going to be along tonight.",
          ],
          correctAnswer: "It's going to be a long night.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“It's going to be a long night.”**",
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

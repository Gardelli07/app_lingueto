import createLessonScreen from "../../LessonScreen";

// Medical conversations (C1-C2), aula 1 (Specialist consultation). Set 10 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o especialista recomenda primeiro?",
          lines: [
            { who: "Doctor", speaker: 0, text: "Before we consider surgery, I'd like to try physical therapy for six weeks." },
            { who: "Vera", speaker: 1, text: "And if it doesn't help?" },
            { who: "Doctor", speaker: 0, text: "Then we'll discuss the surgical options." },
            { who: "Vera", speaker: 1, text: "OK, that sounds reasonable." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn46S1.mp3"),
          options: [
            "Immediate surgery.",
            "Medication only.",
            "Complete rest for a year.",
            "Six weeks of physical therapy.",
          ],
          correctAnswer: "Six weeks of physical therapy.",
          hint: "Before we consider surgery...",
          explanation: "Isso! **Fisioterapia por seis semanas**.",
          correction: "A resposta é **Six weeks of physical therapy.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It's a fairly common condition.",
          transcript: "It's a fairly **common** condition.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn46S2.mp3"),
          options: ["comment", "common", "coming"],
          correctAnswer: "common",
          hint: "Quer dizer comum.",
          explanation: "**Fairly common** = bem comum.",
          correction: "You heard: “It's a fairly **common** condition.”",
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
          say: "Do you have any questions for me?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn46S3.mp3"),
          options: [
            "What's the recovery time if I do need surgery?",
            "Questions are free.",
            "Yes, for you.",
            "Me?",
          ],
          correctAnswer: "What's the recovery time if I do need surgery?",
          hint: "Ele abre para perguntas.",
          explanation: "Perguntar sobre recuperação é essencial.",
          correction: "The best reply is **“What's the recovery time if I do need surgery?”**",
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
          question: "Como a Vera se sente no fim da consulta?",
          lines: [
            { who: "Vera", speaker: 0, text: "So it's not serious?" },
            { who: "Doctor", speaker: 1, text: "It's very treatable. Most patients recover fully." },
            { who: "Vera", speaker: 0, text: "What a relief." },
            { who: "Doctor", speaker: 1, text: "We'll take good care of you." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn46S4.mp3"),
          options: ["Terrified.", "Relieved.", "Angry.", "Confused."],
          correctAnswer: "Relieved.",
          hint: "What a relief.",
          explanation: "Isso! **Aliviada**.",
          correction: "A resposta é **Relieved.**",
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
          say: "We'll need to run a few more tests.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn46S5.mp3"),
          options: [
            "We'll need to run a few more texts.",
            "We won't need to run a few more tests.",
            "We'll need to run a few more tests.",
            "We'll need to run a few tests more.",
          ],
          correctAnswer: "We'll need to run a few more tests.",
          hint: "Ouça need e tests.",
          explanation: "**Run tests** = fazer exames.",
          correction: "You heard: **“We'll need to run a few more tests.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to need to fast before the test.",
          real: "You're gonna needa fast before the test.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn46S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn46S6R.mp3"),
          options: [
            "You're going to need to rest before the test.",
            "You're going to need to fast before the test.",
            "You need to eat before the test.",
            "You're going to need a fast test.",
          ],
          correctAnswer: "You're going to need to fast before the test.",
          reductions: [["going to", "gonna"], ["need to", "needa"]],
          hint: "Gonna needa.",
          explanation: "**Fast** = ficar em jejum.",
          correction: "You heard: **“You're going to need to fast before the test.”**",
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

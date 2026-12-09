import createLessonScreen from "../../LessonScreen";

// Health (A0-A1), aula 1 (At the doctor). Set 10 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que dói?",
          lines: [
            { who: "Doctor", speaker: 0, text: "What's the problem today?" },
            { who: "Sam", speaker: 1, text: "My throat hurts, and I have a fever." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn47S1.mp3"),
          options: ["His tooth.", "His foot.", "His throat."],
          correctAnswer: "His throat.",
          hint: "Ouça a palavra antes de hurts.",
          explanation: "Isso! **My throat hurts** = minha garganta dói.",
          correction: "A resposta é **His throat.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I have a headache.",
          transcript: "I have a **headache**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn47S2.mp3"),
          options: ["head", "headache", "heart"],
          correctAnswer: "headache",
          hint: "É dor de cabeça.",
          explanation: "**Headache** = dor de cabeça.",
          correction: "You heard: “I have a **headache**.”",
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
          say: "How long have you felt sick?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn47S3.mp3"),
          options: ["Since Monday.", "I'm very sick.", "At the hospital."],
          correctAnswer: "Since Monday.",
          hint: "Ela quer saber desde quando.",
          explanation: "**Since Monday** = desde segunda.",
          correction: "The best reply is **“Since Monday.”**",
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
          question: "Onde eles estão?",
          lines: [
            { who: "Doctor", speaker: 0, text: "Open your mouth and say ah." },
            { who: "Sam", speaker: 1, text: "Ahhh." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn47S4.mp3"),
          options: ["At the dentist's.", "At a restaurant.", "At the doctor's office."],
          correctAnswer: "At the doctor's office.",
          hint: "Open your mouth é um pedido de médico.",
          explanation: "Exato! Num **consultório médico**.",
          correction: "A resposta é **At the doctor's office.**",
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
          say: "Drink lots of water.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn47S5.mp3"),
          options: ["Drink lots of milk.", "Drink lots of water.", "Drink a lot of wine."],
          correctAnswer: "Drink lots of water.",
          hint: "É um conselho do médico.",
          explanation: "**Drink lots of water** = beba muita água.",
          correction: "You heard: **“Drink lots of water.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to feel better soon.",
          real: "You're gonna feel better soon.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn47S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn47S6R.mp3"),
          options: [
            "You're going to feel better soon.",
            "You're going to feel bad soon.",
            "You feel better now.",
          ],
          correctAnswer: "You're going to feel better soon.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "**Feel better** = melhorar.",
          correction: "You heard: **“You're going to feel better soon.”**",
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

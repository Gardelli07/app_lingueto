import createLessonScreen from "../../LessonScreen";

// Airport (A0-A1), aula 1 (Check-in). Set 5 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o atendente pede?",
          lines: [
            { who: "Agent", speaker: 0, text: "Good morning. Your passport, please." },
            { who: "Dan", speaker: 1, text: "Here you are." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn22S1.mp3"),
          options: ["Dan's passport.", "Dan's ticket.", "Dan's phone."],
          correctAnswer: "Dan's passport.",
          hint: "Ouça a palavra depois de Your.",
          explanation: "Isso! **Your passport, please** = Seu passaporte, por favor.",
          correction: "A resposta é **Dan's passport.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Do you have any bags to check?",
          transcript: "Do you have any **bags** to check?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn22S2.mp3"),
          options: ["bugs", "backs", "bags"],
          correctAnswer: "bags",
          hint: "São as malas que vão no avião.",
          explanation: "**Bags to check** = malas para despachar.",
          correction: "You heard: “Do you have any **bags** to check?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Agent",
          say: "Window or aisle?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn22S3.mp3"),
          options: ["Yes, please.", "Window, please.", "At ten o'clock."],
          correctAnswer: "Window, please.",
          hint: "Ela quer saber onde você quer sentar.",
          explanation: "**Window** = janela. **Aisle** = corredor.",
          correction: "The best reply is **“Window, please.”**",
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
            { who: "Agent", speaker: 0, text: "Here is your boarding pass. Gate twelve." },
            { who: "Dan", speaker: 1, text: "Thank you. Where is security?" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn22S4.mp3"),
          options: ["At the airport.", "At the train station.", "At a hotel."],
          correctAnswer: "At the airport.",
          hint: "Boarding pass e gate.",
          explanation: "Exato! **Boarding pass** e **gate**: aeroporto.",
          correction: "A resposta é **At the airport.**",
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
          say: "Your flight is on time.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn22S5.mp3"),
          options: [
            "Your flight is on line.",
            "Your fight is on time.",
            "Your flight is on time.",
          ],
          correctAnswer: "Your flight is on time.",
          hint: "É uma notícia boa sobre o voo.",
          explanation: "**On time** = no horário.",
          correction: "You heard: **“Your flight is on time.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What time are we going to board?",
          real: "What time're we gonna board?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn22S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn22S6R.mp3"),
          options: [
            "What time do we board?",
            "What time are we going to board?",
            "What time are we going to land?",
          ],
          correctAnswer: "What time are we going to board?",
          reductions: [["are we", "'re we"], ["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem! **Board** = embarcar.",
          correction: "You heard: **“What time are we going to board?”**",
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

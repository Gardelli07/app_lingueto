import createLessonScreen from "../../LessonScreen";

// Getting around (A0-A1), aula 2 (Buses, platforms, times). Set 4 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Numbers: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Take bus number forty-two.",
          transcript: "Take bus number **forty**-two.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn18S1.mp3"),
          options: ["fourteen", "forty", "four"],
          correctAnswer: "forty",
          hint: "É um número de ônibus com duas palavras.",
          explanation: "**Forty-two** = quarenta e dois.",
          correction: "You heard: “Take bus number **forty**-two.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The train leaves from platform eight.",
          transcript: "The train leaves from platform **eight**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn18S2.mp3"),
          options: ["eight", "eighty", "late"],
          correctAnswer: "eight",
          hint: "É o número da plataforma.",
          explanation: "**Platform eight** = plataforma oito.",
          correction: "You heard: “The train leaves from platform **eight**.”",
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
          say: "The next bus is at three fifteen.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn18S3.mp3"),
          options: [
            "The next bus is at three fifty.",
            "The next bus is at two fifteen.",
            "The next bus is at three fifteen.",
          ],
          correctAnswer: "The next bus is at three fifteen.",
          hint: "Ouça o horário inteiro.",
          explanation: "**Three fifteen** = 3h15.",
          correction: "You heard: **“The next bus is at three fifteen.”**",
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
          say: "It takes twenty minutes.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn18S4.mp3"),
          options: [
            "It takes twelve minutes.",
            "It takes twenty minutes.",
            "It takes twenty seconds.",
          ],
          correctAnswer: "It takes twenty minutes.",
          hint: "É quanto tempo leva.",
          explanation: "**Twenty minutes** = vinte minutos.",
          correction: "You heard: **“It takes twenty minutes.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A que horas sai o trem?",
          lines: [
            { who: "Amy", speaker: 0, text: "What time is the next train to Boston?" },
            { who: "Clerk", speaker: 1, text: "At six forty." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn18S5.mp3"),
          options: ["At 6:40.", "At 6:14.", "At 4:40."],
          correctAnswer: "At 6:40.",
          hint: "Ela responde com hora e minutos.",
          explanation: "Isso! **Six forty** = 6h40.",
          correction: "A resposta é **At 6:40.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Driver",
          say: "That's two fifty.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn18S6.mp3"),
          options: ["It's two o'clock.", "I'm going home.", "Here you go."],
          correctAnswer: "Here you go.",
          hint: "Ele está cobrando a passagem.",
          explanation: "**Here you go** ao entregar o dinheiro.",
          correction: "The best reply is **“Here you go.”**",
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

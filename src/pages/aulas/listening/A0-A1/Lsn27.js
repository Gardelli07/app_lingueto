import createLessonScreen from "../../LessonScreen";

// Hotel (A0-A1), aula 1 (Checking in). Set 6 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por quantas noites é a reserva?",
          lines: [
            { who: "Receptionist", speaker: 0, text: "Hello! Do you have a reservation?" },
            { who: "Mark", speaker: 1, text: "Yes, for three nights. My name is Mark Hill." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn27S1.mp3"),
          options: ["Two nights.", "Three nights.", "Three weeks."],
          correctAnswer: "Three nights.",
          hint: "Ele diz a duração logo depois de Yes.",
          explanation: "Isso! **Three nights** = três noites.",
          correction: "A resposta é **Three nights.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Your room is on the fifth floor.",
          transcript: "Your room is on the fifth **floor**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn27S2.mp3"),
          options: ["floor", "four", "flower"],
          correctAnswer: "floor",
          hint: "É o andar.",
          explanation: "**Floor** = andar.",
          correction: "You heard: “Your room is on the fifth **floor**.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Receptionist",
          say: "Can I see your ID, please?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn27S3.mp3"),
          options: ["I'm in room five.", "Yes, it's late.", "Sure, here you go."],
          correctAnswer: "Sure, here you go.",
          hint: "Ela pede um documento.",
          explanation: "**Sure, here you go** = Claro, aqui está.",
          correction: "The best reply is **“Sure, here you go.”**",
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
            { who: "Receptionist", speaker: 0, text: "Here is your key card. Breakfast is from seven to ten." },
            { who: "Mark", speaker: 1, text: "Great, thanks!" },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn27S4.mp3"),
          options: ["At a bank.", "At a hotel.", "At an airport."],
          correctAnswer: "At a hotel.",
          hint: "Cartão-chave e café da manhã.",
          explanation: "Exato! **Key card** e breakfast: hotel.",
          correction: "A resposta é **At a hotel.**",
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
          say: "Is breakfast included?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn27S5.mp3"),
          options: [
            "Is breakfast included?",
            "Is breakfast in the kitchen?",
            "Is the bread included?",
          ],
          correctAnswer: "Is breakfast included?",
          hint: "É uma pergunta sobre o preço.",
          explanation: "**Included** = incluído.",
          correction: "You heard: **“Is breakfast included?”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "What time do I have to check out?",
          real: "What time do I hafta check out?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn27S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn27S6R.mp3"),
          options: [
            "What time do I check in?",
            "What time do I want to check out?",
            "What time do I have to check out?",
          ],
          correctAnswer: "What time do I have to check out?",
          reductions: [["have to", "hafta"]],
          hint: "Have to vira hafta.",
          explanation: "**Check out** = sair do hotel.",
          correction: "You heard: **“What time do I have to check out?”**",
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

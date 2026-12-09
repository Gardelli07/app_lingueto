import createLessonScreen from "../../LessonScreen";

// Travel problems (B1-B2), aula 1 (The missed connection). Set 3 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o Nick perdeu a conexão?",
          lines: [
            { who: "Agent", speaker: 0, text: "How can I help you, sir?" },
            { who: "Nick", speaker: 1, text: "My first flight was delayed and I missed my connection to Denver." },
            { who: "Agent", speaker: 0, text: "I'm sorry. Let me see what I can do." },
            { who: "Nick", speaker: 1, text: "Thanks. I have a meeting there tomorrow morning." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn11S1.mp3"),
          options: [
            "He was late to the airport.",
            "His first flight was delayed.",
            "He forgot his passport.",
          ],
          correctAnswer: "His first flight was delayed.",
          hint: "Ouça o motivo antes de and I missed.",
          explanation: "Isso! O **primeiro voo atrasou**.",
          correction: "A resposta é **His first flight was delayed.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I can put you on the next flight at six.",
          transcript: "I can put you on the **next** flight at six.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn11S2.mp3"),
          options: ["next", "neck", "nest"],
          correctAnswer: "next",
          hint: "É o próximo.",
          explanation: "**Next flight** = próximo voo.",
          correction: "You heard: “I can put you on the **next** flight at six.”",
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
          say: "The next flight is full, but there's one tomorrow at seven a.m.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn11S3.mp3"),
          options: [
            "Great, I love full flights.",
            "Tomorrow was yesterday.",
            "That's too late. Is there anything with another airline?",
          ],
          correctAnswer: "That's too late. Is there anything with another airline?",
          hint: "Ele tem uma reunião amanhã cedo.",
          explanation: "Pedir outra companhia é a reação lógica.",
          correction: "The best reply is **“That's too late. Is there anything with another airline?”**",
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
            { who: "Agent", speaker: 0, text: "Here's your new boarding pass and a hotel voucher." },
            { who: "Nick", speaker: 1, text: "A hotel? So I'm staying here tonight?" },
            { who: "Agent", speaker: 0, text: "Yes, the shuttle leaves from door four." },
            { who: "Nick", speaker: 1, text: "OK. Thanks for your help." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn11S4.mp3"),
          options: ["At a hotel reception.", "At an airline service desk.", "On a plane."],
          correctAnswer: "At an airline service desk.",
          hint: "Boarding pass e voucher de hotel.",
          explanation: "Exato! No **balcão da companhia aérea**.",
          correction: "A resposta é **At an airline service desk.**",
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
          say: "The shuttle leaves every twenty minutes.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn11S5.mp3"),
          options: [
            "The shuttle leaves every twenty minutes.",
            "The shuttle leaves in twenty minutes.",
            "The shuttle leaves at twenty past.",
          ],
          correctAnswer: "The shuttle leaves every twenty minutes.",
          hint: "Ouça a palavra antes de twenty.",
          explanation: "**Every twenty minutes** = a cada vinte minutos.",
          correction: "You heard: **“The shuttle leaves every twenty minutes.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm not going to make it.",
          real: "I'm not gonna make it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn11S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn11S6R.mp3"),
          options: [
            "I'm not going to take it.",
            "I'm going to make it.",
            "I'm not going to make it.",
          ],
          correctAnswer: "I'm not going to make it.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "**Make it** = conseguir chegar a tempo.",
          correction: "You heard: **“I'm not going to make it.”**",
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

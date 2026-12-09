import createLessonScreen from "../../LessonScreen";

// Home & neighbors (A0-A1), aula 5 (Review of the set). Set 9 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o vizinho pede?",
          lines: [
            { who: "Neighbor", speaker: 0, text: "Hi! Can I borrow your ladder?" },
            { who: "Ray", speaker: 1, text: "Sure, it's in the garage." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn46S1.mp3"),
          options: ["A ladder.", "A letter.", "A lamp."],
          correctAnswer: "A ladder.",
          hint: "É algo que fica na garagem.",
          explanation: "Isso! **Ladder** = escada de mão.",
          correction: "A resposta é **A ladder.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "The keys are on the kitchen table.",
          transcript: "The **keys** are on the kitchen table.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn46S2.mp3"),
          options: ["kiss", "kids", "keys"],
          correctAnswer: "keys",
          hint: "São para abrir a porta.",
          explanation: "**Keys** = chaves.",
          correction: "You heard: “The **keys** are on the kitchen table.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Helen",
          say: "Can you water my plants this weekend?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn46S3.mp3"),
          options: ["Yes, it's water.", "Sure, no problem!", "I like plants."],
          correctAnswer: "Sure, no problem!",
          hint: "Ela pede um favor.",
          explanation: "**Sure, no problem!** aceita o favor.",
          correction: "The best reply is **“Sure, no problem!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I've got to take out the trash.",
          real: "I gotta take out the trash.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn46S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn46S4R.mp3"),
          options: [
            "I've got to take out the trash.",
            "I've got to take out the cash.",
            "I want to take out the trash.",
          ],
          correctAnswer: "I've got to take out the trash.",
          reductions: [["got to", "gotta"]],
          hint: "Got to vira gotta.",
          explanation: "**Take out the trash** = levar o lixo para fora.",
          correction: "You heard: **“I've got to take out the trash.”**",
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
          say: "The rent is due on Friday.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn46S5.mp3"),
          options: [
            "The rent is due on Sunday.",
            "The rain is due on Friday.",
            "The rent is due on Friday.",
          ],
          correctAnswer: "The rent is due on Friday.",
          hint: "Rent é o aluguel.",
          explanation: "**Rent** = aluguel.",
          correction: "You heard: **“The rent is due on Friday.”**",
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
            { who: "Ray", speaker: 0, text: "Hi, I think your cat is in my garden." },
            { who: "Helen", speaker: 1, text: "Oh no! I'm coming right now." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn46S6.mp3"),
          options: [
            "Ray lost his cat.",
            "Helen's cat is in Ray's garden.",
            "Ray is buying a cat.",
          ],
          correctAnswer: "Helen's cat is in Ray's garden.",
          hint: "Ele fala do gato dela.",
          explanation: "Isso! O **gato da Helen** está no jardim do Ray.",
          correction: "A resposta é **Helen's cat is in Ray's garden.**",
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

import createLessonScreen from "../../LessonScreen";

// Café & restaurant (A0-A1), aula 5 (Review of the set). Set 2 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Ben não quer no sanduíche?",
          lines: [
            { who: "Waitress", speaker: 0, text: "Your sandwich comes with onions." },
            { who: "Ben", speaker: 1, text: "No onions, please. I don't like them." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn11S1.mp3"),
          options: ["Cheese.", "Tomatoes.", "Onions."],
          correctAnswer: "Onions.",
          hint: "Ele diz no e o nome da comida.",
          explanation: "Isso! **No onions** = sem cebola.",
          correction: "A resposta é **Onions.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can I have a glass of water?",
          transcript: "Can I have a **glass** of water?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn11S2.mp3"),
          options: ["grass", "glass", "class"],
          correctAnswer: "glass",
          hint: "É onde vai a água.",
          explanation: "**A glass of water** = um copo de água.",
          correction: "You heard: “Can I have a **glass** of water?”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Waitress",
          say: "How is your food?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn11S3.mp3"),
          options: ["It's delicious, thanks!", "It's on the table.", "It's six o'clock."],
          correctAnswer: "It's delicious, thanks!",
          hint: "Ela quer sua opinião sobre a comida.",
          explanation: "**It's delicious** = Está delicioso.",
          correction: "The best reply is **“It's delicious, thanks!”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to have the salad.",
          real: "I'm gonna have the salad.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn11S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn11S4R.mp3"),
          options: [
            "I'm going to make the salad.",
            "I'm having a salad.",
            "I'm going to have the salad.",
          ],
          correctAnswer: "I'm going to have the salad.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem! **Gonna** = going to.",
          correction: "You heard: **“I'm going to have the salad.”**",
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
          say: "Is the tip included?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn11S5.mp3"),
          options: ["Is the tea included?", "Is the tip included?", "Is the trip included?"],
          correctAnswer: "Is the tip included?",
          hint: "Tip é a gorjeta.",
          explanation: "**Tip** = gorjeta. Included = incluída.",
          correction: "You heard: **“Is the tip included?”**",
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
            { who: "Ben", speaker: 0, text: "Excuse me, this isn't my order." },
            { who: "Waitress", speaker: 1, text: "Oh, sorry! I'll change it." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn11S6.mp3"),
          options: [
            "Ben got the wrong food.",
            "Ben is paying the bill.",
            "Ben is ordering dessert.",
          ],
          correctAnswer: "Ben got the wrong food.",
          hint: "Ele diz que não é o pedido dele.",
          explanation: "Isso! Ele recebeu o **pedido errado**.",
          correction: "A resposta é **Ben got the wrong food.**",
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

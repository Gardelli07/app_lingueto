import createLessonScreen from "../../LessonScreen";

// Home & neighbors (A0-A1), aula 3 (The noise problem). Set 9 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Qual é o problema?",
          lines: [
            { who: "Ray", speaker: 0, text: "Excuse me, your music is very loud. It's midnight." },
            { who: "Neighbor", speaker: 1, text: "Oh, sorry! I'll turn it down." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn44S1.mp3"),
          options: ["The door is broken.", "The dog is lost.", "The music is too loud."],
          correctAnswer: "The music is too loud.",
          hint: "Ele fala da música e da hora.",
          explanation: "Isso! A **música está alta demais**.",
          correction: "A resposta é **The music is too loud.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Que horas são?",
          lines: [
            { who: "Ray", speaker: 0, text: "Excuse me, your music is very loud. It's midnight." },
            { who: "Neighbor", speaker: 1, text: "Oh, sorry! I'll turn it down." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn44S2.mp3"),
          options: ["Noon.", "Midnight.", "Nine o'clock."],
          correctAnswer: "Midnight.",
          hint: "Ele diz a hora no final.",
          explanation: "Isso! **Midnight** = meia-noite.",
          correction: "A resposta é **Midnight.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Neighbor",
          say: "Sorry! Is it OK now?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn44S3.mp3"),
          options: ["Yes, much better. Thanks!", "Yes, it's midnight.", "No, I'm Ray."],
          correctAnswer: "Yes, much better. Thanks!",
          hint: "Ele abaixou o som e quer saber se está bom.",
          explanation: "**Much better** = bem melhor.",
          correction: "The best reply is **“Yes, much better. Thanks!”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'll turn it down.",
          transcript: "I'll turn it **down**.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn44S4.mp3"),
          options: ["town", "done", "down"],
          correctAnswer: "down",
          hint: "Turn down = abaixar o volume.",
          explanation: "**Turn it down** = abaixar.",
          correction: "You heard: “I'll turn it **down**.”",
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
          say: "My baby is sleeping.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn44S5.mp3"),
          options: ["My baby is sleepy.", "My baby is sleeping.", "My lady is sleeping."],
          correctAnswer: "My baby is sleeping.",
          hint: "Ele explica por que precisa de silêncio.",
          explanation: "**My baby is sleeping** = Meu bebê está dormindo.",
          correction: "You heard: **“My baby is sleeping.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm trying to sleep.",
          real: "I'm tryna sleep.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn44S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn44S6R.mp3"),
          options: ["I'm trying to sleep.", "I'm trying to eat.", "I'm tired of sleep."],
          correctAnswer: "I'm trying to sleep.",
          reductions: [["trying to", "tryna"]],
          hint: "Trying to vira tryna.",
          explanation: "**Tryna** = trying to.",
          correction: "You heard: **“I'm trying to sleep.”**",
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

import createLessonScreen from "../../LessonScreen";

// Weekend plans (A0-A1), aula 3 (I'm running late… (changing plans)). Set 11 do roteiro
// do chefe (aulas_listening_A0-A1_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Qual é a situação?",
          lines: [
            { who: "Leo", speaker: 0, text: "Hey, I'm running a little late. Can we meet at 7:30 instead?" },
            { who: "Megan", speaker: 1, text: "Sure, no problem. See you at 7:30." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn54S1.mp3"),
          options: [
            "Leo canceled the meeting.",
            "Leo wants to change the meeting time.",
            "Leo will arrive early.",
          ],
          correctAnswer: "Leo wants to change the meeting time.",
          hint: "Running late quer dizer atrasado.",
          explanation: "Isso! Ele está atrasado e quer **mudar o horário**.",
          correction: "A resposta é **Leo wants to change the meeting time.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A que horas eles vão se encontrar?",
          lines: [
            { who: "Leo", speaker: 0, text: "Hey, I'm running a little late. Can we meet at 7:30 instead?" },
            { who: "Megan", speaker: 1, text: "Sure, no problem. See you at 7:30." },
          ],
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn54S2.mp3"),
          options: ["At 7:30.", "At 7:00.", "At 8:30."],
          correctAnswer: "At 7:30.",
          hint: "Ele sugere um horário novo.",
          explanation: "Isso! **At 7:30**.",
          correction: "A resposta é **At 7:30.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Leo",
          say: "Sorry, I can't come tonight.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn54S3.mp3"),
          options: ["Great! See you tonight.", "It's at seven.", "That's OK. Maybe next time!"],
          correctAnswer: "That's OK. Maybe next time!",
          hint: "Ele cancela.",
          explanation: "**Maybe next time!** = Quem sabe da próxima vez!",
          correction: "The best reply is **“That's OK. Maybe next time!”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Can we meet at 7:30 instead?",
          transcript: "Can we meet at 7:30 **instead**?",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn54S4.mp3"),
          options: ["inside", "instead", "instant"],
          correctAnswer: "instead",
          hint: "Quer dizer em vez disso.",
          explanation: "**Instead** = em vez disso.",
          correction: "You heard: “Can we meet at 7:30 **instead**?”",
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
          say: "I'm stuck in traffic.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn54S5.mp3"),
          options: [
            "I'm stuck in traffic.",
            "I'm stuck in the traffic light.",
            "I'm sick in traffic.",
          ],
          correctAnswer: "I'm stuck in traffic.",
          hint: "Ele explica o atraso.",
          explanation: "**Stuck in traffic** = preso no trânsito.",
          correction: "You heard: **“I'm stuck in traffic.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to be there in ten minutes.",
          real: "I'm gonna be there in ten minutes.",
          audioSource: require("../../../../../mp3/LS/A0-A1/Lsn54S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/A0-A1/Lsn54S6R.mp3"),
          options: [
            "I'm going to be there in two minutes.",
            "I'm there in ten minutes.",
            "I'm going to be there in ten minutes.",
          ],
          correctAnswer: "I'm going to be there in ten minutes.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm going to be there in ten minutes.”**",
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

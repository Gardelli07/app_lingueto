import createLessonScreen from "../../LessonScreen";

// Dating (B1-B2), aula 4 (The voice message). Set 7 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Gist→detail: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          variant: "situation",
          question: "Que tipo de áudio é este?",
          lines: [
            { who: "Jess", speaker: 0, text: "Hey Ryan, it's Jess. I just wanted to say thanks for last night. Call me when you get this!" },
            { who: "Voice", speaker: 1, text: "End of message. To replay, press one." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn34S1.mp3"),
          options: ["A live phone call.", "A radio ad.", "A voice message."],
          correctAnswer: "A voice message.",
          hint: "End of message.",
          explanation: "Isso! Uma **mensagem de voz**.",
          correction: "A resposta é **A voice message.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Jess ligou?",
          lines: [
            { who: "Jess", speaker: 0, text: "Hey Ryan, it's Jess. I just wanted to say thanks for last night. Call me when you get this!" },
            { who: "Voice", speaker: 1, text: "End of message. To replay, press one." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn34S2.mp3"),
          options: ["To cancel a date.", "To thank him for last night.", "To ask for money."],
          correctAnswer: "To thank him for last night.",
          hint: "Ouça I just wanted to say.",
          explanation: "Isso! Para **agradecer pela noite anterior**.",
          correction: "A resposta é **To thank him for last night.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Jess",
          say: "Hey! You called me back!",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn34S3.mp3"),
          options: ["Of course. I loved your message.", "I'm calling back.", "Back is behind."],
          correctAnswer: "Of course. I loved your message.",
          hint: "Ela está feliz com o retorno.",
          explanation: "**I loved your message** é carinhoso.",
          correction: "The best reply is **“Of course. I loved your message.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Call me when you get this.",
          transcript: "Call me when you **get** this.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn34S4.mp3"),
          options: ["got", "guess", "get"],
          correctAnswer: "get",
          hint: "Get this = receber esta mensagem.",
          explanation: "**When you get this** = quando receber isto.",
          correction: "You heard: “Call me when you **get** this.”",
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
          say: "I just wanted to say thanks.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn34S5.mp3"),
          options: [
            "I just wanted to say hi.",
            "I just wanted to say thanks.",
            "I just want to say thanks.",
          ],
          correctAnswer: "I just wanted to say thanks.",
          hint: "Ouça o tempo verbal e a última palavra.",
          explanation: "**Just wanted to say thanks** = só queria agradecer.",
          correction: "You heard: **“I just wanted to say thanks.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I was going to call you.",
          real: "I was gonna call ya.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn34S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn34S6R.mp3"),
          options: [
            "I was going to call you.",
            "I was going to text you.",
            "I'm going to call you.",
          ],
          correctAnswer: "I was going to call you.",
          reductions: [["going to", "gonna"], ["you", "ya"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I was going to call you.”**",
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

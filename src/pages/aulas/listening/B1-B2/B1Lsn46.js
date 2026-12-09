import createLessonScreen from "../../LessonScreen";

// Neighbors & conflicts (B1-B2), aula 1 (The party next door). Set 10 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o Owen bateu na porta?",
          lines: [
            { who: "Owen", speaker: 0, text: "Hi, sorry to bother you. It's two a.m. and the music is really loud." },
            { who: "Neighbor", speaker: 1, text: "Oh, man, I'm sorry. It's my birthday." },
            { who: "Owen", speaker: 0, text: "Happy birthday! But I have work at seven." },
            { who: "Neighbor", speaker: 1, text: "Totally. I'll turn it down." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn46S1.mp3"),
          options: [
            "He wanted to join the party.",
            "He needed sugar.",
            "The music was too loud.",
          ],
          correctAnswer: "The music was too loud.",
          hint: "Ouça a primeira fala.",
          explanation: "Isso! A **música estava alta**.",
          correction: "A resposta é **The music was too loud.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Sorry to bother you.",
          transcript: "Sorry to **bother** you.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn46S2.mp3"),
          options: ["brother", "bother", "bottle"],
          correctAnswer: "bother",
          hint: "Quer dizer incomodar.",
          explanation: "**Sorry to bother you** = desculpe incomodar.",
          correction: "You heard: “Sorry to **bother** you.”",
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
          say: "Hey, why don't you join us?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn46S3.mp3"),
          options: [
            "Thanks, but I really need to sleep.",
            "Join is a verb.",
            "Yes, I'm joining a club.",
          ],
          correctAnswer: "Thanks, but I really need to sleep.",
          hint: "Ele convida você para a festa.",
          explanation: "Recusar com educação e explicar é ideal.",
          correction: "The best reply is **“Thanks, but I really need to sleep.”**",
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
            { who: "Neighbor", speaker: 0, text: "Everybody, keep it down! My neighbor has work tomorrow." },
            { who: "Guest", speaker: 1, text: "Aw, OK." },
            { who: "Neighbor", speaker: 0, text: "Thanks, guys." },
            { who: "Guest", speaker: 1, text: "Happy birthday again!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn46S4.mp3"),
          options: [
            "The party is starting.",
            "The neighbor is calling the police.",
            "The host asks his guests to be quieter.",
          ],
          correctAnswer: "The host asks his guests to be quieter.",
          hint: "Keep it down = falem mais baixo.",
          explanation: "Isso! Ele pede aos convidados para **fazer menos barulho**.",
          correction: "A resposta é **The host asks his guests to be quieter.**",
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
          say: "I'll keep it down.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn46S5.mp3"),
          options: ["I'll keep it now.", "I'll keep it down.", "I'll put it down."],
          correctAnswer: "I'll keep it down.",
          hint: "Keep it down = diminuir o barulho.",
          explanation: "**Keep it down** = fazer menos barulho.",
          correction: "You heard: **“I'll keep it down.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I didn't know you could hear it.",
          real: "I didn't know ya could hear it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn46S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn46S6R.mp3"),
          options: [
            "I didn't know you could hear it.",
            "I didn't know you could see it.",
            "I don't know if you could hear it.",
          ],
          correctAnswer: "I didn't know you could hear it.",
          reductions: [["you", "ya"]],
          hint: "You vira ya.",
          explanation: "Muito bem!",
          correction: "You heard: **“I didn't know you could hear it.”**",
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

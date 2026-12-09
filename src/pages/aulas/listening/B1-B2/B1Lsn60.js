import createLessonScreen from "../../LessonScreen";

// Social media (B1-B2), aula 5 (Review of the set). Set 12 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que a Hannah apagou o post?",
          lines: [
            { who: "Leo", speaker: 0, text: "Why did you delete your post?" },
            { who: "Hannah", speaker: 1, text: "People were leaving really mean comments." },
            { who: "Leo", speaker: 0, text: "Ugh, the internet can be awful." },
            { who: "Hannah", speaker: 1, text: "I'm taking a break from social media." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn60S1.mp3"),
          options: ["People left mean comments.", "It had a typo.", "Her mom asked her to."],
          correctAnswer: "People left mean comments.",
          hint: "Ouça a resposta dela.",
          explanation: "Isso! **Mean comments** = comentários maldosos.",
          correction: "A resposta é **People left mean comments.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm taking a break from social media.",
          transcript: "I'm taking a **break** from social media.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn60S2.mp3"),
          options: ["brake", "bread", "break"],
          correctAnswer: "break",
          hint: "Quer dizer pausa.",
          explanation: "**Taking a break** = dando um tempo.",
          correction: "You heard: “I'm taking a **break** from social media.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Hannah",
          say: "Should I reply to the haters?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn60S3.mp3"),
          options: ["Haters are replies.", "I wouldn't. Just ignore them.", "I replied."],
          correctAnswer: "I wouldn't. Just ignore them.",
          hint: "Ela pede conselho.",
          explanation: "**I wouldn't** = eu não faria isso.",
          correction: "The best reply is **“I wouldn't. Just ignore them.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I don't want to talk about it.",
          real: "I don't wanna talk about it.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn60S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn60S4R.mp3"),
          options: [
            "I don't want to talk about it.",
            "I don't want to think about it.",
            "I didn't want to talk about it.",
          ],
          correctAnswer: "I don't want to talk about it.",
          reductions: [["want to", "wanna"]],
          hint: "Want to vira wanna.",
          explanation: "Muito bem!",
          correction: "You heard: **“I don't want to talk about it.”**",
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
          say: "Tag me in the photo.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn60S5.mp3"),
          options: ["Tag me in the video.", "Tell me in the photo.", "Tag me in the photo."],
          correctAnswer: "Tag me in the photo.",
          hint: "Tag = marcar.",
          explanation: "**Tag me** = me marca.",
          correction: "You heard: **“Tag me in the photo.”**",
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
            { who: "Hannah", speaker: 0, text: "Hi everyone, welcome back to my channel!" },
            { who: "Leo", speaker: 1, text: "Hannah, you're live. Your hair is a mess!" },
            { who: "Hannah", speaker: 0, text: "Oh no. Um... that's the vibe today!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn60S6.mp3"),
          options: [
            "Hannah is at the hairdresser.",
            "Hannah is doing a live video.",
            "Hannah is watching TV.",
          ],
          correctAnswer: "Hannah is doing a live video.",
          hint: "Welcome back to my channel e you're live.",
          explanation: "Isso! Ela está **fazendo uma live**.",
          correction: "A resposta é **Hannah is doing a live video.**",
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

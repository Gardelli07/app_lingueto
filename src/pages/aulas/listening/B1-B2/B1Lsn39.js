import createLessonScreen from "../../LessonScreen";

// Team meeting (B1-B2), aula 4 (Agreeing vs disagreeing politely). Set 8 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Tone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O Raj concorda com a ideia?",
          lines: [
            { who: "Manager", speaker: 0, text: "I think we should launch in March." },
            { who: "Raj", speaker: 1, text: "I see your point, but I'm not sure we'll be ready." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn39S1.mp3"),
          options: ["No, he politely disagrees.", "Yes, completely.", "He doesn't care."],
          correctAnswer: "No, he politely disagrees.",
          hint: "I see your point, but...",
          explanation: "Isso! É uma **discordância educada**.",
          correction: "A resposta é **No, he politely disagrees.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "A Kim concorda?",
          lines: [
            { who: "Manager", speaker: 0, text: "Let's use the blue design." },
            { who: "Kim", speaker: 1, text: "Absolutely. That's exactly what I was thinking." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn39S2.mp3"),
          options: ["No, she disagrees.", "She's not sure.", "Yes, strongly."],
          correctAnswer: "Yes, strongly.",
          hint: "Absolutely e exactly.",
          explanation: "Isso! Ela **concorda totalmente**.",
          correction: "A resposta é **Yes, strongly.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Raj quer dizer?",
          lines: [
            { who: "Manager", speaker: 0, text: "We'll finish everything in two days." },
            { who: "Raj", speaker: 1, text: "Sure, no problem. Who needs sleep?" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn39S3.mp3"),
          options: [
            "Two days is easy.",
            "Two days is not realistic.",
            "He wants to sleep at work.",
          ],
          correctAnswer: "Two days is not realistic.",
          hint: "Who needs sleep com ironia.",
          explanation: "Isso! Ele acha o prazo **irreal**.",
          correction: "A resposta é **Two days is not realistic.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Manager",
          say: "I really think this is the best option.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn39S4.mp3"),
          options: [
            "I understand, but could we look at the numbers again?",
            "You're wrong.",
            "OK, whatever.",
          ],
          correctAnswer: "I understand, but could we look at the numbers again?",
          hint: "Você discorda, mas quer ser educado.",
          explanation: "**I understand, but...** discorda com respeito.",
          correction: "The best reply is **“I understand, but could we look at the numbers again?”**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Kim",
          say: "What if we added a video to the presentation?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn39S5.mp3"),
          options: ["Ideas are great.", "I added it.", "Great idea! I can help with that."],
          correctAnswer: "Great idea! I can help with that.",
          hint: "Ela propõe uma ideia.",
          explanation: "Apoiar e oferecer ajuda é o ideal.",
          correction: "The best reply is **“Great idea! I can help with that.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I see your point.",
          transcript: "I see your **point**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn39S6.mp3"),
          options: ["paint", "point", "pint"],
          correctAnswer: "point",
          hint: "Quer dizer argumento.",
          explanation: "**I see your point** = entendo seu argumento.",
          correction: "You heard: “I see your **point**.”",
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

import createLessonScreen from "../../LessonScreen";

// Social media (B1-B2), aula 1 (A video goes viral). Set 12 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Quantas visualizações o vídeo teve?",
          lines: [
            { who: "Hannah", speaker: 0, text: "Did you see my video? It has two million views!" },
            { who: "Leo", speaker: 1, text: "Wait, the one with your dog dancing?" },
            { who: "Hannah", speaker: 0, text: "Yes! It went viral overnight." },
            { who: "Leo", speaker: 1, text: "That's insane!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn56S1.mp3"),
          options: ["Two thousand.", "Two million.", "Twelve million."],
          correctAnswer: "Two million.",
          hint: "Ouça o número antes de views.",
          explanation: "Isso! **Two million**.",
          correction: "A resposta é **Two million.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "It went viral overnight.",
          transcript: "It went viral **overnight**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn56S2.mp3"),
          options: ["overnight", "over", "night"],
          correctAnswer: "overnight",
          hint: "Quer dizer da noite para o dia.",
          explanation: "**Overnight** = da noite para o dia.",
          correction: "You heard: “It went viral **overnight**.”",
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
          say: "Are brands contacting you now?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn56S3.mp3"),
          options: [
            "Brands are viral.",
            "I'm contacting now.",
            "Yeah, two already sent me messages!",
          ],
          correctAnswer: "Yeah, two already sent me messages!",
          hint: "Ele pergunta sobre patrocínios.",
          explanation: "Responder com detalhes é natural.",
          correction: "The best reply is **“Yeah, two already sent me messages!”**",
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
          question: "Sobre o que eles estão falando?",
          lines: [
            { who: "Hannah", speaker: 0, text: "I posted it as a joke." },
            { who: "Leo", speaker: 1, text: "And now you're famous." },
            { who: "Hannah", speaker: 0, text: "My phone won't stop buzzing." },
            { who: "Leo", speaker: 1, text: "Turn off the notifications!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn56S4.mp3"),
          options: ["A broken phone.", "A video that became popular.", "A dog that got lost."],
          correctAnswer: "A video that became popular.",
          hint: "Posted, famous e notifications.",
          explanation: "Isso! Um **vídeo que viralizou**.",
          correction: "A resposta é **A video that became popular.**",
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
          say: "Don't read the comments.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn56S5.mp3"),
          options: [
            "Don't read the comments.",
            "Don't read the contents.",
            "Don't delete the comments.",
          ],
          correctAnswer: "Don't read the comments.",
          hint: "Ouça o verbo e o final.",
          explanation: "**Comments** = comentários.",
          correction: "You heard: **“Don't read the comments.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "You're going to be an influencer.",
          real: "You're gonna be an influencer.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn56S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn56S6R.mp3"),
          options: [
            "You're going to be on the internet.",
            "You're an influencer.",
            "You're going to be an influencer.",
          ],
          correctAnswer: "You're going to be an influencer.",
          reductions: [["going to", "gonna"]],
          hint: "Going to vira gonna.",
          explanation: "Muito bem!",
          correction: "You heard: **“You're going to be an influencer.”**",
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

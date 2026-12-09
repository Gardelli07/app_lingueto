import createLessonScreen from "../../LessonScreen";

// Travel problems (B1-B2), aula 5 (Review of the set). Set 3 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que aconteceu com o passaporte?",
          lines: [
            { who: "Nick", speaker: 0, text: "I think I left my passport in the taxi." },
            { who: "Kim", speaker: 1, text: "Oh no! Do you have the driver's number?" },
            { who: "Nick", speaker: 0, text: "I paid with the app, so I can contact him." },
            { who: "Kim", speaker: 1, text: "Do it now!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn15S1.mp3"),
          options: ["He left it in the taxi.", "It was stolen.", "It expired."],
          correctAnswer: "He left it in the taxi.",
          hint: "Ouça a primeira fala.",
          explanation: "Isso! Ele **esqueceu no táxi**.",
          correction: "A resposta é **He left it in the taxi.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Our flight was overbooked.",
          transcript: "Our **flight** was overbooked.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn15S2.mp3"),
          options: ["fight", "light", "flight"],
          correctAnswer: "flight",
          hint: "É o voo.",
          explanation: "**Overbooked** = com mais passagens vendidas do que lugares.",
          correction: "You heard: “Our **flight** was overbooked.”",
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
          say: "Would you take a later flight for a $300 voucher?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn15S3.mp3"),
          options: [
            "No, I'm a voucher.",
            "Sure, if I can get there tonight.",
            "Yes, it was later.",
          ],
          correctAnswer: "Sure, if I can get there tonight.",
          hint: "Ela oferece uma compensação.",
          explanation: "Aceitar com uma condição é esperto.",
          correction: "The best reply is **“Sure, if I can get there tonight.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "Do you want to share a taxi?",
          real: "D'ya wanna share a cab?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn15S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn15S4R.mp3"),
          options: [
            "Do you want to share a taxi?",
            "Do you want to take a taxi?",
            "Did you share a taxi?",
          ],
          correctAnswer: "Do you want to share a taxi?",
          reductions: [["do you", "d'ya"], ["want to", "wanna"], ["taxi", "cab"]],
          hint: "Cab é outra palavra para táxi.",
          explanation: "Muito bem! **Cab** = táxi.",
          correction: "You heard: **“Do you want to share a taxi?”**",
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
          say: "The train is running fifteen minutes behind.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn15S5.mp3"),
          options: [
            "The train is running fifty minutes behind.",
            "The train is arriving fifteen minutes behind.",
            "The train is running fifteen minutes behind.",
          ],
          correctAnswer: "The train is running fifteen minutes behind.",
          hint: "Ouça o número.",
          explanation: "**Running behind** = atrasado.",
          correction: "You heard: **“The train is running fifteen minutes behind.”**",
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
            { who: "Nick", speaker: 0, text: "Finally! Our bags!" },
            { who: "Kim", speaker: 1, text: "Wait, that's not mine. Mine has a yellow ribbon." },
            { who: "Nick", speaker: 0, text: "Oh, there it is." },
            { who: "Kim", speaker: 1, text: "Great. Let's get out of here." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn15S6.mp3"),
          options: [
            "They're checking in.",
            "They're picking up their luggage.",
            "They're buying souvenirs.",
          ],
          correctAnswer: "They're picking up their luggage.",
          hint: "Eles procuram as malas.",
          explanation: "Isso! Eles estão **pegando as malas**.",
          correction: "A resposta é **They're picking up their luggage.**",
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

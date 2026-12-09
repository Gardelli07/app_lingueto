import createLessonScreen from "../../LessonScreen";

// Moving abroad (B1-B2), aula 5 (Review of the set). Set 15 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Review: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Bruna precisa para abrir uma conta?",
          lines: [
            { who: "Banker", speaker: 0, text: "Do you have a SIN number?" },
            { who: "Bruna", speaker: 1, text: "Sorry, what's a SIN?" },
            { who: "Banker", speaker: 0, text: "A Social Insurance Number. You get it at Service Canada." },
            { who: "Bruna", speaker: 1, text: "Oh, OK. I'll go there first." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn75S1.mp3"),
          options: ["A Social Insurance Number.", "A Brazilian passport.", "A credit card."],
          correctAnswer: "A Social Insurance Number.",
          hint: "Ouça a explicação da sigla.",
          explanation: "Isso! **Social Insurance Number**.",
          correction: "A resposta é **A Social Insurance Number.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "I'm still adjusting to the time zone.",
          transcript: "I'm still adjusting to the time **zone**.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn75S2.mp3"),
          options: ["stone", "zoom", "zone"],
          correctAnswer: "zone",
          hint: "Time zone = fuso horário.",
          explanation: "**Time zone** = fuso horário.",
          correction: "You heard: “I'm still adjusting to the time **zone**.”",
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
          say: "Welcome to the neighborhood! Where are you from?",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn75S3.mp3"),
          options: ["From the neighborhood.", "From Brazil. I just moved in.", "I'm welcome."],
          correctAnswer: "From Brazil. I just moved in.",
          hint: "Ele dá boas-vindas.",
          explanation: "Responder com a origem é natural.",
          correction: "The best reply is **“From Brazil. I just moved in.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I'm going to try to call more often.",
          real: "I'm gonna try ta call more often.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn75S4.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/B1-B2/B1Lsn75S4R.mp3"),
          options: [
            "I'm going to try to call more often.",
            "I'm going to try to call more friends.",
            "I try to call more often.",
          ],
          correctAnswer: "I'm going to try to call more often.",
          reductions: [["going to", "gonna"], ["to call", "ta call"]],
          hint: "To vira ta antes do verbo.",
          explanation: "Muito bem!",
          correction: "You heard: **“I'm going to try to call more often.”**",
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
          say: "It took me a while to adjust.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn75S5.mp3"),
          options: [
            "It took me a while to adapt.",
            "It takes me a while to adjust.",
            "It took me a while to adjust.",
          ],
          correctAnswer: "It took me a while to adjust.",
          hint: "Ouça o tempo verbal e o verbo.",
          explanation: "**Took me a while** = levou um tempo.",
          correction: "You heard: **“It took me a while to adjust.”**",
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
            { who: "Bruna", speaker: 0, text: "Mom? Can you see me? It's snowing!" },
            { who: "Mom", speaker: 1, text: "Oh my God, look at all that snow!" },
            { who: "Bruna", speaker: 0, text: "My first snow ever!" },
            { who: "Mom", speaker: 1, text: "Take a picture for grandma!" },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn75S6.mp3"),
          options: [
            "Bruna is at the beach.",
            "Bruna is video calling her mom about the snow.",
            "Bruna is moving back.",
          ],
          correctAnswer: "Bruna is video calling her mom about the snow.",
          hint: "Can you see me? e snow.",
          explanation: "Isso! Ela mostra a **primeira neve** à mãe por vídeo.",
          correction: "A resposta é **Bruna is video calling her mom about the snow.**",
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

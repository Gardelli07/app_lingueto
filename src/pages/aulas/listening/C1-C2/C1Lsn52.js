import createLessonScreen from "../../LessonScreen";

// Overheard (with noise) (C1-C2), aula 2 (On a busy street). Set 11 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Gist→detail: 6 slides,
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
            { who: "Tourist", speaker: 0, text: "Excuse me, is the museum this way?" },
            { who: "Local", speaker: 1, text: "Sorry? It's so loud with the construction!" },
            { who: "Tourist", speaker: 0, text: "THE MUSEUM? THIS WAY?" },
            { who: "Local", speaker: 1, text: "Oh! Two blocks down, then left at the church." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn52S1.mp3"),
          options: [
            "A construction worker giving orders.",
            "A museum guide.",
            "A taxi ride.",
            "A tourist asking for directions on a noisy street.",
          ],
          correctAnswer: "A tourist asking for directions on a noisy street.",
          hint: "Construction e repetição.",
          explanation: "Isso! **Turista pedindo direção na rua barulhenta**.",
          correction: "A resposta é **A tourist asking for directions on a noisy street.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Como chegar ao museu?",
          lines: [
            { who: "Tourist", speaker: 0, text: "Excuse me, is the museum this way?" },
            { who: "Local", speaker: 1, text: "Sorry? It's so loud with the construction!" },
            { who: "Tourist", speaker: 0, text: "THE MUSEUM? THIS WAY?" },
            { who: "Local", speaker: 1, text: "Oh! Two blocks down, then left at the church." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn52S2.mp3"),
          options: [
            "Two blocks up, then right.",
            "Left at the construction.",
            "Straight for ten blocks.",
            "Two blocks down, then left at the church.",
          ],
          correctAnswer: "Two blocks down, then left at the church.",
          hint: "Ouça a última fala.",
          explanation: "Isso! **Dois quarteirões, esquerda na igreja**.",
          correction: "A resposta é **Two blocks down, then left at the church.**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Por que o turista grita?",
          lines: [
            { who: "Tourist", speaker: 0, text: "Excuse me, is the museum this way?" },
            { who: "Local", speaker: 1, text: "Sorry? It's so loud with the construction!" },
            { who: "Tourist", speaker: 0, text: "THE MUSEUM? THIS WAY?" },
            { who: "Local", speaker: 1, text: "Oh! Two blocks down, then left at the church." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn52S3.mp3"),
          options: [
            "He's angry.",
            "He's lost his voice.",
            "Because of the construction noise.",
            "He's excited.",
          ],
          correctAnswer: "Because of the construction noise.",
          hint: "It's so loud with the construction.",
          explanation: "Isso! **Por causa do barulho da obra**.",
          correction: "A resposta é **Because of the construction noise.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Local",
          say: "You can't miss it.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn52S4.mp3"),
          options: ["I'll miss it.", "Great, thanks so much!", "Can't is no.", "It's missing."],
          correctAnswer: "Great, thanks so much!",
          hint: "Ele diz que é fácil achar.",
          explanation: "Agradecer encerra bem.",
          correction: "The best reply is **“Great, thanks so much!”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Left at the church.",
          transcript: "Left at the **church**.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn52S5.mp3"),
          options: ["chess", "church", "chair"],
          correctAnswer: "church",
          hint: "É a igreja.",
          explanation: "**Church** = igreja.",
          correction: "You heard: “Left at the **church**.”",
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
          say: "It's right across from the station.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn52S6.mp3"),
          options: [
            "It's right across from the station.",
            "It's right across from the nation.",
            "It's right next to the station.",
            "It's right across from the stations.",
          ],
          correctAnswer: "It's right across from the station.",
          hint: "Across from = em frente a.",
          explanation: "**Across from** = em frente a.",
          correction: "You heard: **“It's right across from the station.”**",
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

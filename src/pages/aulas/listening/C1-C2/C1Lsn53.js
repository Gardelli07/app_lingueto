import createLessonScreen from "../../LessonScreen";

// Overheard (with noise) (C1-C2), aula 3 (A bad connection). Set 11 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Phone: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que o Tom está tentando dizer?",
          lines: [
            { who: "Tom", speaker: 0, text: "I'm... the... late... train... delayed." },
            { who: "Ines", speaker: 1, text: "Tom? You're breaking up!" },
            { who: "Tom", speaker: 0, text: "I SAID my train is delayed. I'll be an hour late." },
            { who: "Ines", speaker: 1, text: "OK, got it now!" },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn53S1.mp3"),
          options: [
            "He missed the train.",
            "He's not coming.",
            "He's already there.",
            "His train is delayed; he'll be an hour late.",
          ],
          correctAnswer: "His train is delayed; he'll be an hour late.",
          hint: "Ouça a repetição clara.",
          explanation: "Isso! **Trem atrasado, uma hora de atraso**.",
          correction: "A resposta é **His train is delayed; he'll be an hour late.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Ines",
          say: "You're cutting out. Can you text me instead?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn53S2.mp3"),
          options: [
            "I'm cutting paper.",
            "Out is outside.",
            "Sure, texting you now.",
            "Instead of what?",
          ],
          correctAnswer: "Sure, texting you now.",
          hint: "A ligação está ruim.",
          explanation: "Mudar para mensagem resolve.",
          correction: "The best reply is **“Sure, texting you now.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "You're breaking up.",
          transcript: "You're **breaking** up.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn53S3.mp3"),
          options: ["breaking", "baking", "braking"],
          correctAnswer: "breaking",
          hint: "Breaking up = a voz cortando.",
          explanation: "**You're breaking up** = sua voz está cortando.",
          correction: "You heard: “You're **breaking** up.”",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Onde eles vão se encontrar?",
          lines: [
            { who: "Tom", speaker: 0, text: "Let's meet at the... not the main entrance... the side one." },
            { who: "Ines", speaker: 1, text: "The side entrance by the parking lot?" },
            { who: "Tom", speaker: 0, text: "Exactly." },
            { who: "Ines", speaker: 1, text: "OK, see you there." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn53S4.mp3"),
          options: [
            "The side entrance by the parking lot.",
            "The main entrance.",
            "Inside the station.",
            "At a café.",
          ],
          correctAnswer: "The side entrance by the parking lot.",
          hint: "Not the main... the side one.",
          explanation: "Isso! **Entrada lateral, no estacionamento**.",
          correction: "A resposta é **The side entrance by the parking lot.**",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Tom",
          say: "Can you hear me now?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn53S5.mp3"),
          options: [
            "Now I can't.",
            "Yes, much better. Go ahead.",
            "Hear is here.",
            "Better now.",
          ],
          correctAnswer: "Yes, much better. Go ahead.",
          hint: "Ele confere a ligação.",
          explanation: "Confirmar e convidar a continuar.",
          correction: "The best reply is **“Yes, much better. Go ahead.”**",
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
          say: "Sorry, I'm going through a tunnel.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn53S6.mp3"),
          options: [
            "Sorry, I'm going through a channel.",
            "Sorry, I'm going to a tunnel.",
            "Sorry, I'm going through a tunnel.",
            "Sorry, I went through a tunnel.",
          ],
          correctAnswer: "Sorry, I'm going through a tunnel.",
          hint: "Tunnel = túnel.",
          explanation: "**Going through a tunnel** = passando por um túnel.",
          correction: "You heard: **“Sorry, I'm going through a tunnel.”**",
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

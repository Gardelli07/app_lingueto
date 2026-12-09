import createLessonScreen from "../../LessonScreen";

// Neighbors & conflicts (B1-B2), aula 4 (You can / can't park here). Set 10 do roteiro
// do chefe (aulas_listening_B1-B2_set01a16.txt), forma Can/can't: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise32",
    activity: {
      questions: [
        {
          kicker: "WHAT DID THEY SAY?",
          title: "O que eles disseram?",
          instruction: "Ouça a frase e escolha o que você ouviu.",
          say: "You can't park here after six.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn49S1.mp3"),
          options: [
            "You can park here after six.",
            "You can't park here after sixty.",
            "You can't park here after six.",
          ],
          correctAnswer: "You can't park here after six.",
          hint: "Ouça can't.",
          explanation: "**Can't park after six** = não pode estacionar depois das seis.",
          correction: "You heard: **“You can't park here after six.”**",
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
          say: "You can leave your bike in the hall.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn49S2.mp3"),
          options: [
            "You can't leave your bike in the hall.",
            "You can leave your bike in the hall.",
            "You can leave your bike in the hole.",
          ],
          correctAnswer: "You can leave your bike in the hall.",
          hint: "O can fraco é permissão.",
          explanation: "**Can leave your bike** = pode deixar a bicicleta.",
          correction: "You heard: **“You can leave your bike in the hall.”**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "We can't have barbecues on the balcony.",
          transcript: "We **can't** have barbecues on the balcony.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn49S3.mp3"),
          options: ["can't", "can", "cat"],
          correctAnswer: "can't",
          hint: "É uma proibição.",
          explanation: "**Can't have barbecues** = não pode fazer churrasco.",
          correction: "You heard: “We **can't** have barbecues on the balcony.”",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Residents can use the pool until nine.",
          transcript: "Residents can use the **pool** until nine.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn49S4.mp3"),
          options: ["pull", "poll", "pool"],
          correctAnswer: "pool",
          hint: "É a piscina.",
          explanation: "**Pool** = piscina.",
          correction: "You heard: “Residents can use the **pool** until nine.”",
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
          say: "I can hear everything through the wall.",
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn49S5.mp3"),
          options: [
            "I can't hear anything through the wall.",
            "I can hear everything through the wall.",
            "I can hear everything through the hall.",
          ],
          correctAnswer: "I can hear everything through the wall.",
          hint: "Ouça can e everything.",
          explanation: "**Through the wall** = através da parede.",
          correction: "You heard: **“I can hear everything through the wall.”**",
        },
      ],
    },
  },
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "O que a Iris pode fazer?",
          lines: [
            { who: "Iris", speaker: 0, text: "Can I put plants in the hallway?" },
            { who: "Manager", speaker: 1, text: "You can't put them in the hallway, but you can use the rooftop garden." },
            { who: "Iris", speaker: 0, text: "Oh, there's a rooftop garden?" },
            { who: "Manager", speaker: 1, text: "Yes, on the tenth floor." },
          ],
          audioSource: require("../../../../../mp3/LS/B1-B2/B1Lsn49S6.mp3"),
          options: ["Use the rooftop garden.", "Put plants in the hallway.", "Nothing."],
          correctAnswer: "Use the rooftop garden.",
          hint: "Ouça can't e depois can.",
          explanation: "Isso! Corredor **não**, terraço **sim**.",
          correction: "A resposta é **Use the rooftop garden.**",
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

import createLessonScreen from "../../LessonScreen";

// Podcasts & interviews (C1-C2), aula 1 (A podcast episode). Set 3 do roteiro
// do chefe (aulas_listening_C1-C2_set01a16.txt), forma Episode: 6 slides,
// uma pergunta por slide. Audios <aula>S<slide> (real speed com R).
const LESSON_SLIDES = [
  {
    component: "Exercise28",
    activity: {
      questions: [
        {
          question: "Qual é a tese principal da convidada?",
          lines: [
            { who: "Host", speaker: 0, text: "So your book argues that boredom is actually good for us?" },
            { who: "Nora", speaker: 1, text: "Absolutely. When we're bored, the brain starts wandering, and that's where creativity comes from." },
            { who: "Host", speaker: 0, text: "So we should put our phones down." },
            { who: "Nora", speaker: 1, text: "At least sometimes, yes." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn11S1.mp3"),
          options: [
            "Phones make us smarter.",
            "Boredom is dangerous.",
            "Boredom fuels creativity.",
            "Creativity is genetic.",
          ],
          correctAnswer: "Boredom fuels creativity.",
          hint: "Ouça that's where creativity comes from.",
          explanation: "Isso! O **tédio alimenta a criatividade**.",
          correction: "A resposta é **Boredom fuels creativity.**",
        },
      ],
    },
  },
  {
    component: "Exercise29",
    activity: {
      questions: [
        {
          say: "Let's dive right in.",
          transcript: "Let's **dive** right in.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn11S2.mp3"),
          options: ["dive", "drive", "dime"],
          correctAnswer: "dive",
          hint: "Dive in = começar direto.",
          explanation: "**Dive right in** = entrar direto no assunto.",
          correction: "You heard: “Let's **dive** right in.”",
        },
      ],
    },
  },
  {
    component: "Exercise30",
    activity: {
      questions: [
        {
          friend: "Host",
          say: "What made you want to write about this?",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn11S3.mp3"),
          options: [
            "Writing is made.",
            "I want to write.",
            "This is a book.",
            "Honestly, I realized I hadn't been bored in years.",
          ],
          correctAnswer: "Honestly, I realized I hadn't been bored in years.",
          hint: "Ele pergunta a motivação.",
          explanation: "Uma resposta pessoal e direta é ideal.",
          correction: "The best reply is **“Honestly, I realized I hadn't been bored in years.”**",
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
          question: "Em que momento do podcast estamos?",
          lines: [
            { who: "Host", speaker: 0, text: "Before we wrap up, where can people find your book?" },
            { who: "Nora", speaker: 1, text: "It's out everywhere, and there's an audiobook too." },
            { who: "Host", speaker: 0, text: "Fantastic. Thanks so much for coming on." },
            { who: "Nora", speaker: 1, text: "My pleasure." },
          ],
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn11S4.mp3"),
          options: [
            "The end of the episode.",
            "The beginning.",
            "An ad break.",
            "A listener question.",
          ],
          correctAnswer: "The end of the episode.",
          hint: "Before we wrap up.",
          explanation: "Isso! O **fim do episódio**.",
          correction: "A resposta é **The end of the episode.**",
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
          say: "That really resonated with me.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn11S5.mp3"),
          options: [
            "That really reasonated with me.",
            "That really resonated with me.",
            "That really resonated with them.",
            "That rarely resonated with me.",
          ],
          correctAnswer: "That really resonated with me.",
          hint: "Resonate = tocar, fazer sentido.",
          explanation: "**Resonated with me** = fez muito sentido para mim.",
          correction: "You heard: **“That really resonated with me.”**",
        },
      ],
    },
  },
  {
    component: "Exercise31",
    activity: {
      questions: [
        {
          normal: "I was going to say the same thing.",
          real: "I was gonna say the same thing.",
          audioSource: require("../../../../../mp3/LS/C1-C2/C1Lsn11S6.mp3"),
          audioSourceReal: require("../../../../../mp3/LS/C1-C2/C1Lsn11S6R.mp3"),
          options: [
            "I was going to say the same thing.",
            "I was going to say something.",
            "I'm going to say the same thing.",
            "I was going to see the same thing.",
          ],
          correctAnswer: "I was going to say the same thing.",
          reductions: [["going to", "gonna"]],
          hint: "Gonna = going to.",
          explanation: "Muito bem!",
          correction: "You heard: **“I was going to say the same thing.”**",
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
